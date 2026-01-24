import { useNavigate } from 'react-router-dom';
import { FiMapPin, FiBriefcase, FiClock } from 'react-icons/fi';
import './JobCard.css';

// Import logos
import googleLogo from '../../assets/logos/google.svg';
import amazonLogo from '../../assets/logos/amazon.svg';
import microsoftLogo from '../../assets/logos/microsoft.svg';
import metaLogo from '../../assets/logos/meta.svg';

const JobCard = ({ job }) => {
  const navigate = useNavigate();

  // Company logos mapping
  const companyLogos = {
    'Google': googleLogo,
    'Amazon': amazonLogo,
    'Microsoft': microsoftLogo,
    'Meta': metaLogo,
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const handleViewDetails = () => {
    navigate(`/jobs/${job._id}`);
  };

  // Get logo - use local if available, otherwise fallback to Clearbit
  const getCompanyLogo = () => {
    if (companyLogos[job.company]) {
      return companyLogos[job.company];
    }
    return `https://logo.clearbit.com/${job.company.toLowerCase().replace(/\s/g, '')}.com`;
  };

  return (
    <div className="job-card" onClick={handleViewDetails}>
      <div className="job-card-header">
        <div className="company-logo-small">
          <img 
            src={getCompanyLogo()} 
            onError={(e) => e.target.src = 'https://via.placeholder.com/50'}
            alt={job.company}
          />
        </div>
        <div className="job-card-title-section">
          <h3>{job.title}</h3>
          <p className="company-name">{job.company}</p>
        </div>
        <span className="job-badge">{job.type}</span>
      </div>
      
      <div className="job-details">
        <div className="job-detail-item">
          <FiMapPin />
          <span>{job.location}</span>
        </div>
        <div className="job-detail-item">
          <FiBriefcase />
          <span>{job.experience}</span>
        </div>
        <div className="job-detail-item">
          <FiClock />
          <span>Posted {formatDate(job.createdAt)}</span>
        </div>
      </div>
      
      <p className="job-description">
        {job.description.substring(0, 120)}...
      </p>

      <div className="job-skills">
        {job.skills?.slice(0, 3).map((skill, index) => (
          <span key={index} className="skill-pill">{skill}</span>
        ))}
        {job.skills?.length > 3 && (
          <span className="skill-pill more">+{job.skills.length - 3}</span>
        )}
      </div>
      
      <div className="job-card-footer">
        <div className="salary">{job.salary}</div>
        <button className="btn-apply-card">Apply Now</button>
      </div>
    </div>
  );
};

export default JobCard;