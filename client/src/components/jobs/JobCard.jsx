import { useNavigate } from 'react-router-dom';
import { FiMapPin, FiBriefcase, FiClock } from 'react-icons/fi';
import './JobCard.css';

const JobCard = ({ job }) => {
  const navigate = useNavigate();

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

  return (
    <div className="job-card" onClick={handleViewDetails}>
      <div className="job-card-header">
        <div className="company-logo-small">
          <img 
            src={`https://logo.clearbit.com/${job.company.toLowerCase().replace(/\s/g, '')}.com`} 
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