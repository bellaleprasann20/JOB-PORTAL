import Application from '../models/Application.js';
import Job from '../models/Job.js';
import User from '../models/User.js';

// @desc    Apply for a job
// @route   POST /api/applications/:jobId
// @access  Private (JobSeeker only)
export const applyForJob = async (req, res) => {
  try {
    const { jobId } = req.params;
    const { coverLetter, name, email, education } = req.body;

    console.log('Application data received:', { jobId, name, email, education, hasFile: !!req.file });

    // Check if job exists
    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    // Check if already applied
    const existingApplication = await Application.findOne({
      job: jobId,
      applicant: req.user._id,
    });

    if (existingApplication) {
      return res.status(400).json({ message: 'You have already applied for this job' });
    }

    // Check if file was uploaded
    if (!req.file) {
      return res.status(400).json({ message: 'Please upload your resume' });
    }

    // Create application
    const application = await Application.create({
      job: jobId,
      applicant: req.user._id,
      resumeUrl: `/uploads/${req.file.filename}`,
      coverLetter: coverLetter || '',
    });

    // Update user profile with application info if provided
    if (name || email || education) {
      const user = await User.findById(req.user._id);
      if (user) {
        if (name && name !== user.name) user.name = name;
        if (education) {
          // Store education in user profile (you might want to add this field to User model)
          user.education = education;
        }
        await user.save();
      }
    }

    // Add application to job's applicants array
    job.applicants.push(application._id);
    await job.save();

    // Populate the application data before sending response
    const populatedApplication = await Application.findById(application._id)
      .populate('job', 'title company location type salary')
      .populate('applicant', 'name email');

    console.log('Application created successfully:', populatedApplication._id);

    res.status(201).json(populatedApplication);
  } catch (error) {
    console.error('Application error:', error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user's applications
// @route   GET /api/applications/my-applications
// @access  Private (JobSeeker only)
export const getMyApplications = async (req, res) => {
  try {
    console.log('Fetching applications for user:', req.user._id);

    const applications = await Application.find({ applicant: req.user._id })
      .populate('job', 'title company location type salary status')
      .sort({ appliedAt: -1 });

    console.log(`Found ${applications.length} applications`);

    res.json(applications);
  } catch (error) {
    console.error('Error fetching applications:', error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get applications for a specific job
// @route   GET /api/applications/job/:jobId
// @access  Private (Employer only)
export const getApplicationsByJob = async (req, res) => {
  try {
    const { jobId } = req.params;

    // Check if job exists and user owns it
    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    if (job.postedBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(401).json({ message: 'Not authorized' });
    }

    const applications = await Application.find({ job: jobId })
      .populate('applicant', 'name email phone skills experience education')
      .sort({ appliedAt: -1 });

    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update application status
// @route   PATCH /api/applications/:id/status
// @access  Private (Employer only)
export const updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const application = await Application.findById(req.params.id).populate('job');

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    // Check if user owns the job
    if (application.job.postedBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(401).json({ message: 'Not authorized' });
    }

    application.status = status;
    application.reviewedAt = Date.now();
    application.reviewedBy = req.user._id;

    const updatedApplication = await application.save();

    // Populate before sending response
    const populatedApplication = await Application.findById(updatedApplication._id)
      .populate('applicant', 'name email')
      .populate('job', 'title company');

    res.json(populatedApplication);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Withdraw application
// @route   DELETE /api/applications/:id
// @access  Private (JobSeeker only)
export const withdrawApplication = async (req, res) => {
  try {
    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    // Check if user owns the application
    if (application.applicant.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    // Only allow withdrawal if status is pending
    if (application.status !== 'pending') {
      return res.status(400).json({ 
        message: 'Cannot withdraw application that has been reviewed' 
      });
    }

    // Remove application from job's applicants array
    await Job.findByIdAndUpdate(application.job, {
      $pull: { applicants: application._id },
    });

    await application.deleteOne();

    res.json({ message: 'Application withdrawn successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};