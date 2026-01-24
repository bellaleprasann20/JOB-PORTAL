import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import { useAuth } from '../../context/AuthContext';
import { toast } from 'react-toastify';
import { FiCheckCircle, FiBriefcase, FiMapPin, FiDollarSign } from 'react-icons/fi';
import './Apply.css';

// Import logos
import googleLogo from '../../assets/logos/google.svg';
import amazonLogo from '../../assets/logos/amazon.svg';
import microsoftLogo from '../../assets/logos/microsoft.svg';
import metaLogo from '../../assets/logos/meta.svg';

const Apply = () => {
  const { positionId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [applicationData, setApplicationData] = useState(null);

  // Company logos mapping
  const companyLogos = {
    'Google': googleLogo,
    'Amazon': amazonLogo,
    'Microsoft': microsoftLogo,
    'Meta': metaLogo,
  };

  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    education: '',
    experience: '',
    resumeFile: null,
    coverLetter: '',
    termsAccepted: false,
  });

  useEffect(() => {
    if (!user) {
      toast.info('Please login to apply');
      navigate('/login');
      return;
    }

    if (user.role !== 'jobseeker') {
      toast.error('Only job seekers can apply for jobs');
      navigate('/');
      return;
    }

    // Get application data from sessionStorage
    const storedData = sessionStorage.getItem('applicationData');
    if (storedData) {
      setApplicationData(JSON.parse(storedData));
    }
  }, [user, navigate]);

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    
    if (type === 'checkbox') {
      setFormData({ ...formData, [name]: checked });
    } else if (type === 'file') {
      setFormData({ ...formData, [name]: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!formData.name || !formData.email || !formData.phone || !formData.education || !formData.resumeFile) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (!formData.termsAccepted) {
      toast.error('Please accept the terms and conditions');
      return;
    }

    setSubmitting(true);

    try {
      // Simulate API call (replace with actual API call)
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      toast.success('Application submitted successfully!');
      setSuccess(true);
      
      // Clear sessionStorage
      sessionStorage.removeItem('applicationData');
    } catch (error) {
      toast.error('Failed to submit application');
    } finally {
      setSubmitting(false);
    }
  };

  if (!applicationData) {
    return (
      <>
        <Navbar />
        <div className="apply-page">
          <div className="container">
            <div className="error-message">
              <p>No application data found. Please select a position from the companies page.</p>
              <button onClick={() => navigate('/companies')} className="btn-primary">
                Browse Companies
              </button>
            </div>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  if (success) {
    return (
      <>
        <Navbar />
        <div className="apply-page">
          <div className="container">
            <div className="success-container">
              <FiCheckCircle className="success-icon-large" />
              <h1>Application Submitted Successfully!</h1>
              <p className="success-message">
                Thank you for applying to <strong>{applicationData.position}</strong> at <strong>{applicationData.company}</strong>
              </p>
              <div className="success-timeline-box">
                <p><strong>We will review your application and update you within 24-48 hours</strong></p>
              </div>
              <p className="success-note">
                Please check your email ({formData.email}) for further updates regarding your application status.
              </p>
              <div className="success-actions">
                <button onClick={() => navigate('/jobseeker/applications')} className="btn-primary">
                  View My Applications
                </button>
                <button onClick={() => navigate('/companies')} className="btn-outline">
                  Browse More Jobs
                </button>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="apply-page">
        <div className="container">
          <div className="apply-layout">
            {/* Left: Job Info */}
            <div className="job-info-sidebar">
              <div className="job-info-card">
                <h3>Position Details</h3>
                <div className="job-info-item">
                  <FiBriefcase />
                  <div>
                    <span className="label">Position</span>
                    <span className="value">{applicationData.position}</span>
                  </div>
                </div>
                <div className="job-info-item">
                  <img 
                    src={companyLogos[applicationData.company] || googleLogo}
                    alt={applicationData.company}
                    className="company-logo-mini"
                  />
                  <div>
                    <span className="label">Company</span>
                    <span className="value">{applicationData.company}</span>
                  </div>
                </div>
                <div className="job-info-item">
                  <FiMapPin />
                  <div>
                    <span className="label">Location</span>
                    <span className="value">{applicationData.location}</span>
                  </div>
                </div>
                <div className="job-info-item">
                  <FiDollarSign />
                  <div>
                    <span className="label">Salary</span>
                    <span className="value">{applicationData.salary}</span>
                  </div>
                </div>
              </div>

              <div className="tips-card">
                <h4>Application Tips</h4>
                <ul>
                  <li>✓ Use a professional email address</li>
                  <li>✓ Upload an updated resume (PDF format)</li>
                  <li>✓ Write a personalized cover letter</li>
                  <li>✓ Double-check all information</li>
                </ul>
              </div>
            </div>

            {/* Right: Application Form */}
            <div className="application-form-container">
              <h1>Submit Your Application</h1>
              <p className="form-subtitle">Fill in your details to apply for this position</p>

              <form onSubmit={handleSubmit} className="application-form">
                <div className="form-section">
                  <h3>Personal Information</h3>
                  
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Full Name *</label>
                      <input
                        type="text"
                        name="name"
                        className="form-input"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        className="form-input"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your.email@example.com"
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      className="form-input"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 9876543210"
                      required
                    />
                  </div>
                </div>

                <div className="form-section">
                  <h3>Professional Details</h3>
                  
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Highest Education *</label>
                      <select
                        name="education"
                        className="form-select"
                        value={formData.education}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select your education</option>
                        <option value="High School">High School</option>
                        <option value="Bachelor's">Bachelor's Degree</option>
                        <option value="Master's">Master's Degree</option>
                        <option value="PhD">PhD</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label className="form-label">Years of Experience *</label>
                      <input
                        type="text"
                        name="experience"
                        className="form-input"
                        value={formData.experience}
                        onChange={handleChange}
                        placeholder="e.g., 3 years"
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Upload Resume *</label>
                    <input
                      type="file"
                      name="resumeFile"
                      accept=".pdf,.doc,.docx"
                      onChange={handleChange}
                      className="form-input"
                      required
                    />
                    <small className="form-help">Accepted formats: PDF, DOC, DOCX (Max 5MB)</small>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Cover Letter (Optional)</label>
                    <textarea
                      name="coverLetter"
                      className="form-textarea"
                      value={formData.coverLetter}
                      onChange={handleChange}
                      placeholder="Tell us why you're the perfect fit for this role..."
                      rows="6"
                    />
                  </div>
                </div>

                <div className="form-section">
                  <div className="checkbox-container">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        name="termsAccepted"
                        checked={formData.termsAccepted}
                        onChange={handleChange}
                        required
                      />
                      <span>
                        I agree to the <a href="/terms" target="_blank">Terms and Conditions</a> and 
                        understand that my information will be processed according to the 
                        <a href="/privacy" target="_blank"> Privacy Policy</a>
                      </span>
                    </label>
                  </div>
                </div>

                <div className="form-actions">
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => navigate('/companies')}
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    className="btn-primary"
                    disabled={submitting}
                  >
                    {submitting ? 'Submitting...' : 'Submit Application'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Apply;