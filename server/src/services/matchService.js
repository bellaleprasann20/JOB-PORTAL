import Job from '../models/Job.js';
import User from '../models/User.js';

class MatchService {
  // Calculate match percentage between user skills and job requirements
  calculateMatch(userSkills, jobSkills) {
    if (!userSkills || !jobSkills || userSkills.length === 0 || jobSkills.length === 0) {
      return 0;
    }

    const matchedSkills = userSkills.filter((userSkill) =>
      jobSkills.some((jobSkill) =>
        jobSkill.toLowerCase().includes(userSkill.toLowerCase()) ||
        userSkill.toLowerCase().includes(jobSkill.toLowerCase())
      )
    );

    return Math.round((matchedSkills.length / jobSkills.length) * 100);
  }

  // Get recommended jobs for a user
  async getRecommendedJobs(userId, limit = 10) {
    try {
      const user = await User.findById(userId);
      if (!user || user.role !== 'jobseeker') {
        return [];
      }

      const jobs = await Job.find({ status: 'open' })
        .populate('postedBy', 'name company')
        .limit(50);

      // Calculate match score for each job
      const jobsWithScores = jobs.map((job) => {
        const matchScore = this.calculateMatch(user.skills || [], job.skills || []);
        return {
          job,
          matchScore,
        };
      });

      // Sort by match score and return top matches
      const recommendedJobs = jobsWithScores
        .sort((a, b) => b.matchScore - a.matchScore)
        .slice(0, limit)
        .map((item) => ({
          ...item.job.toObject(),
          matchScore: item.matchScore,
        }));

      return recommendedJobs;
    } catch (error) {
      console.error('Error getting recommended jobs:', error);
      return [];
    }
  }

  // Get recommended candidates for a job
  async getRecommendedCandidates(jobId, limit = 20) {
    try {
      const job = await Job.findById(jobId);
      if (!job) {
        return [];
      }

      const candidates = await User.find({ role: 'jobseeker' }).limit(100);

      // Calculate match score for each candidate
      const candidatesWithScores = candidates.map((candidate) => {
        const matchScore = this.calculateMatch(
          candidate.skills || [],
          job.skills || []
        );
        return {
          candidate: {
            _id: candidate._id,
            name: candidate.name,
            email: candidate.email,
            skills: candidate.skills,
            experience: candidate.experience,
            location: candidate.location,
          },
          matchScore,
        };
      });

      // Sort by match score and return top matches
      return candidatesWithScores
        .sort((a, b) => b.matchScore - a.matchScore)
        .slice(0, limit);
    } catch (error) {
      console.error('Error getting recommended candidates:', error);
      return [];
    }
  }

  // Find similar jobs
  async findSimilarJobs(jobId, limit = 5) {
    try {
      const job = await Job.findById(jobId);
      if (!job) {
        return [];
      }

      const jobs = await Job.find({
        _id: { $ne: jobId },
        status: 'open',
      })
        .populate('postedBy', 'name company')
        .limit(20);

      // Calculate similarity score
      const jobsWithScores = jobs.map((otherJob) => {
        const matchScore = this.calculateMatch(
          job.skills || [],
          otherJob.skills || []
        );
        return {
          job: otherJob,
          matchScore,
        };
      });

      return jobsWithScores
        .sort((a, b) => b.matchScore - a.matchScore)
        .slice(0, limit)
        .map((item) => item.job);
    } catch (error) {
      console.error('Error finding similar jobs:', error);
      return [];
    }
  }
}

export default new MatchService();