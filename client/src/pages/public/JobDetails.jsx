import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import Loader from '../../components/common/Loader';
import { jobService } from '../../services/jobService';
import { applicationService } from '../../services/applicationService';
import { useAuth } from '../../context/AuthContext';
import { toast } from 'react-toastify';
import { FiMapPin, FiBriefcase, FiClock, FiDollarSign, FiCheckCircle, FiAward, FiTrendingUp } from 'react-icons/fi';
import './JobDetails.css';

// Import logos
import googleLogo from '../../assets/logos/google.svg';
import amazonLogo from '../../assets/logos/amazon.svg';
import microsoftLogo from '../../assets/logos/microsoft.svg';
import metaLogo from '../../assets/logos/meta.svg';

const JobDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [showApplicationForm, setShowApplicationForm] = useState(false);
  const [applicationSuccess, setApplicationSuccess] = useState(false);

  const topCompanies = [
    { name: 'Google', openRoles: 12, logo: googleLogo },
    { name: 'Amazon', openRoles: 25, logo: amazonLogo },
    { name: 'Microsoft', openRoles: 8, logo: microsoftLogo },
    { name: 'Meta', openRoles: 15, logo: metaLogo }
  ];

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
    education: '',
    resumeFile: null,
    coverLetter: '',
    termsAccepted: false,
  });

  useEffect(() => {
    fetchJobDetails();
  }, [id]);

  useEffect(() => {
    // Pre-fill form with user data when user is available
    if (user) {
      setFormData(prev => ({
        ...prev,
        name: user.name || '',
        email: user.email || '',
      }));
    }
  }, [user]);

  const fetchJobDetails = async () => {
    try {
      const data = await jobService.getJobById(id);
      const enhancedJob = {
        ...data,
        companyInfo: data.companyInfo || "This company is a global leader in technology, fostering an environment of innovation and diversity.",
        perks: data.perks || ["Health Insurance", "Remote Work", "Gym Membership", "Equity Options"],
      };
      setJob(enhancedJob);
    } catch (error) {
      toast.error('Failed to fetch job details');
    } finally {
      setLoading(false);
    }
  };

  const handleApplyClick = () => {
    if (!user) {
      toast.info('Please login to apply');
      navigate('/login');
      return;
    }
    if (user.role !== 'jobseeker') {
      toast.error('Only job seekers can apply for jobs');
      return;
    }
    setShowApplicationForm(true);
  };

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
    
    if (!formData.name || !formData.email || !formData.education || !formData.resumeFile) {
      toast.error('Please fill in all required fields');
      return;
    }
    if (!formData.termsAccepted) {
      toast.error('Please accept the terms and conditions');
      return;
    }

    setApplying(true);
    
    try {
      const data = new FormData();
      data.append('resume', formData.resumeFile);
      data.append('coverLetter', formData.coverLetter);
      data.append('name', formData.name);
      data.append('email', formData.email);
      data.append('education', formData.education);

      await applicationService.applyForJob(id, data);
      
      toast.success('Application submitted successfully!');
      setApplicationSuccess(true);
      setShowApplicationForm(false);
      
      // Reset form
      setFormData({
        name: user?.name || '',
        email: user?.email || '',
        education: '',
        resumeFile: null,
        coverLetter: '',
        termsAccepted: false,
      });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to submit application');
    } finally {
      setApplying(false);
    }
  };

  if (loading) return <Loader />;
  if (!job) return <div className="not-found">Job not found</div>;

  return (
    <>
      <Navbar />
      <div className="job-details-page">
        <div className="container">
          <div className="job-details-layout">
            
            <div className="job-main-content">
              <header className="job-header">
                <div className="company-branding">
                  <img 
                    src={companyLogos[job.company] || googleLogo}
                    alt="logo" 
                    className="company-logo" 
                  />
                  <div>
                    <h1>{job.title}</h1>
                    <p className="company-name">{job.company} <FiAward className="verified-icon" /></p>
                  </div>
                </div>

                <div className="job-meta-grid">
                  <div className="meta-box"><FiMapPin /> <span>{job.location}</span></div>
                  <div className="meta-box"><FiBriefcase /> <span>{job.type}</span></div>
                  <div className="meta-box"><FiClock /> <span>{job.experience}</span></div>
                  <div className="meta-box"><FiDollarSign /> <span>{job.salary}</span></div>
                </div>
              </header>

              <section className="job-description-section">
                <h3>About the Role</h3>
                <p>{job.description}</p>
                
                <h3>Key Requirements</h3>
                <ul className="styled-list">
                  {job.requirements?.map((req, index) => (
                    <li key={index}>{req}</li>
                  ))}
                </ul>

                <h3>Required Skills</h3>
                <div className="skills-tags">
                  {job.skills?.map((skill, index) => (
                    <span key={index} className="skill-tag">{skill}</span>
                  ))}
                </div>

                <h3>Benefits & Perks</h3>
                <div className="perks-grid">
                  {job.perks?.map((perk, index) => (
                    <div key={index} className="perk-item">✓ {perk}</div>
                  ))}
                </div>
              </section>
            </div>

            <aside className="job-sidebar">
              <div className="sticky-sidebar">
                {!applicationSuccess ? (
                  !showApplicationForm ? (
                    <div className="apply-card shadow">
                      <h3>Ready to Apply?</h3>
                      <p>Join a fast-growing team of developers and engineers.</p>
                      <button onClick={handleApplyClick} className="btn-primary-large">
                        Apply Now
                      </button>
                    </div>
                  ) : (
                    <div className="apply-card form-card shadow">
                      <h3>Submit Application</h3>
                      <form onSubmit={handleSubmit}>
                        <input 
                          type="text" 
                          name="name" 
                          placeholder="Full Name *" 
                          value={formData.name}
                          onChange={handleChange} 
                          required 
                        />
                        <input 
                          type="email" 
                          name="email" 
                          placeholder="Email *" 
                          value={formData.email}
                          onChange={handleChange} 
                          required 
                        />
                        <select name="education" value={formData.education} onChange={handleChange} required>
                          <option value="">Select Education *</option>
                          <option value="High School">High School</option>
                          <option value="Bachelor's">Bachelor's Degree</option>
                          <option value="Master's">Master's Degree</option>
                          <option value="PhD">PhD</option>
                        </select>
                        <label>Resume (PDF/DOC) *</label>
                        <input type="file" name="resumeFile" accept=".pdf,.doc,.docx" onChange={handleChange} required />
                        <textarea 
                          name="coverLetter" 
                          placeholder="Cover letter (optional)" 
                          value={formData.coverLetter}
                          onChange={handleChange}
                        />
                        <div className="checkbox-row">
                          <input 
                            type="checkbox" 
                            name="termsAccepted" 
                            checked={formData.termsAccepted}
                            onChange={handleChange} 
                            required 
                          />
                          <span>I agree to the terms and conditions</span>
                        </div>
                        <div className="form-btns">
                          <button type="button" onClick={() => setShowApplicationForm(false)} className="btn-cancel">
                            Cancel
                          </button>
                          <button type="submit" className="btn-submit" disabled={applying}>
                            {applying ? 'Sending...' : 'Submit'}
                          </button>
                        </div>
                      </form>
                    </div>
                  )
                ) : (
                  <div className="apply-card success-card shadow">
                    <FiCheckCircle className="success-icon" />
                    <h3>Application Submitted!</h3>
                    <p className="success-message">
                      Thank you for applying to <strong>{job.title}</strong> at {job.company}.
                    </p>
                    <div className="success-timeline">
                      <p><strong>We will update you within 24-48 hours</strong></p>
                    </div>
                    <p className="success-note">Please check your email for updates.</p>
                    <button onClick={() => navigate('/jobseeker/applications')} className="btn-outline">
                      Track Application Status
                    </button>
                  </div>
                )}

                <div className="top-companies-card shadow">
                  <h4 className="section-title"><FiTrendingUp /> Top Hiring Companies</h4>
                  <div className="companies-list">
                    {topCompanies.map((comp, idx) => (
                      <div key={idx} className="mini-company-row">
                        <img src={comp.logo} alt={comp.name} />
                        <div className="comp-info">
                          <span className="name">{comp.name}</span>
                          <span className="roles">{comp.openRoles} Open Roles</span>
                        </div>
                        <Link to="/jobs" className="view-link">View</Link>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default JobDetails;