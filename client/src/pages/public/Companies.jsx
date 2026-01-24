import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import { FiMapPin, FiBriefcase, FiArrowRight } from 'react-icons/fi';
import './Companies.css';

// Import logos from assets
import googleLogo from '../../assets/logos/google.svg';
import amazonLogo from '../../assets/logos/amazon.svg';
import microsoftLogo from '../../assets/logos/microsoft.svg';
import metaLogo from '../../assets/logos/meta.svg';

const Companies = () => {
  const navigate = useNavigate();
  const [selectedCompany, setSelectedCompany] = useState(null);

  // Mock company data with sub-roles
  const companies = [
    {
      id: 1,
      name: 'Google',
      logo: googleLogo,
      description: 'A global technology leader in search, cloud, and AI',
      totalOpenings: 45,
      location: 'Mountain View, CA',
      positions: [
        {
          id: 'g1',
          title: 'SDE I - Software Development Engineer',
          department: 'Engineering',
          location: 'Bangalore, India',
          type: 'Full-time',
          experience: '0-2 years',
          salary: '₹15-25 LPA'
        },
        {
          id: 'g2',
          title: 'SDE II - Backend Engineer',
          department: 'Engineering',
          location: 'Hyderabad, India',
          type: 'Full-time',
          experience: '2-5 years',
          salary: '₹30-45 LPA'
        },
        {
          id: 'g3',
          title: 'Web Developer - Frontend',
          department: 'Engineering',
          location: 'Remote',
          type: 'Full-time',
          experience: '1-3 years',
          salary: '₹20-35 LPA'
        },
        {
          id: 'g4',
          title: 'AI/ML Engineer',
          department: 'Research',
          location: 'Bangalore, India',
          type: 'Full-time',
          experience: '3-6 years',
          salary: '₹40-60 LPA'
        },
        {
          id: 'g5',
          title: 'DevOps Engineer',
          department: 'Infrastructure',
          location: 'Mumbai, India',
          type: 'Full-time',
          experience: '2-4 years',
          salary: '₹25-40 LPA'
        }
      ]
    },
    {
      id: 2,
      name: 'Amazon',
      logo: amazonLogo,
      description: 'World\'s largest online retailer and cloud services provider',
      totalOpenings: 120,
      location: 'Seattle, WA',
      positions: [
        {
          id: 'a1',
          title: 'Software Development Engineer I',
          department: 'AWS',
          location: 'Bangalore, India',
          type: 'Full-time',
          experience: '0-2 years',
          salary: '₹18-28 LPA'
        },
        {
          id: 'a2',
          title: 'Full Stack Developer',
          department: 'E-commerce',
          location: 'Hyderabad, India',
          type: 'Full-time',
          experience: '2-4 years',
          salary: '₹28-42 LPA'
        },
        {
          id: 'a3',
          title: 'Data Engineer',
          department: 'Analytics',
          location: 'Chennai, India',
          type: 'Full-time',
          experience: '3-5 years',
          salary: '₹35-50 LPA'
        },
        {
          id: 'a4',
          title: 'Cloud Solutions Architect',
          department: 'AWS',
          location: 'Pune, India',
          type: 'Full-time',
          experience: '5-8 years',
          salary: '₹50-75 LPA'
        },
        {
          id: 'a5',
          title: 'Mobile App Developer',
          department: 'Mobile',
          location: 'Bangalore, India',
          type: 'Full-time',
          experience: '2-4 years',
          salary: '₹25-40 LPA'
        }
      ]
    },
    {
      id: 3,
      name: 'Microsoft',
      logo: microsoftLogo,
      description: 'Leading technology company in software and cloud services',
      totalOpenings: 30,
      location: 'Redmond, WA',
      positions: [
        {
          id: 'm1',
          title: 'Software Engineer',
          department: 'Azure',
          location: 'Bangalore, India',
          type: 'Full-time',
          experience: '1-3 years',
          salary: '₹20-35 LPA'
        },
        {
          id: 'm2',
          title: 'Senior SDE - Cloud Services',
          department: 'Azure',
          location: 'Hyderabad, India',
          type: 'Full-time',
          experience: '4-7 years',
          salary: '₹45-65 LPA'
        },
        {
          id: 'm3',
          title: 'Frontend Developer - React',
          department: 'Office 365',
          location: 'Noida, India',
          type: 'Full-time',
          experience: '2-4 years',
          salary: '₹30-45 LPA'
        },
        {
          id: 'm4',
          title: 'AI Research Engineer',
          department: 'AI Research',
          location: 'Bangalore, India',
          type: 'Full-time',
          experience: '3-6 years',
          salary: '₹40-70 LPA'
        }
      ]
    },
    {
      id: 4,
      name: 'Meta',
      logo: metaLogo,
      description: 'Social technology company behind Facebook, Instagram, and WhatsApp',
      totalOpenings: 15,
      location: 'Menlo Park, CA',
      positions: [
        {
          id: 'f1',
          title: 'Software Engineer - Backend',
          department: 'Core Engineering',
          location: 'Bangalore, India',
          type: 'Full-time',
          experience: '2-4 years',
          salary: '₹35-55 LPA'
        },
        {
          id: 'f2',
          title: 'Frontend Engineer - React',
          department: 'Product',
          location: 'Gurgaon, India',
          type: 'Full-time',
          experience: '2-5 years',
          salary: '₹40-60 LPA'
        },
        {
          id: 'f3',
          title: 'Machine Learning Engineer',
          department: 'AI',
          location: 'Bangalore, India',
          type: 'Full-time',
          experience: '3-6 years',
          salary: '₹50-80 LPA'
        },
        {
          id: 'f4',
          title: 'Mobile Engineer - iOS/Android',
          department: 'Mobile',
          location: 'Hyderabad, India',
          type: 'Full-time',
          experience: '3-5 years',
          salary: '₹45-65 LPA'
        }
      ]
    }
  ];

  const handleCompanyClick = (company) => {
    setSelectedCompany(selectedCompany?.id === company.id ? null : company);
  };

  const handleApplyClick = (companyName, position) => {
    // Store in sessionStorage for the application page
    sessionStorage.setItem('applicationData', JSON.stringify({
      company: companyName,
      position: position.title,
      location: position.location,
      salary: position.salary
    }));
    navigate(`/apply/${position.id}`);
  };

  return (
    <>
      <Navbar />
      <div className="companies-page">
        <div className="companies-hero">
          <div className="container">
            <h1>Top Hiring Companies</h1>
            <p>Explore opportunities at world's leading tech companies</p>
          </div>
        </div>

        <div className="container">
          <div className="companies-grid">
            {companies.map((company) => (
              <div key={company.id} className="company-card-wrapper">
                <div 
                  className={`company-card ${selectedCompany?.id === company.id ? 'active' : ''}`}
                  onClick={() => handleCompanyClick(company)}
                >
                  <div className="company-header">
                    <img src={company.logo} alt={company.name} className="company-logo-large" />
                    <div className="company-info">
                      <h2>{company.name}</h2>
                      <p className="company-desc">{company.description}</p>
                      <div className="company-meta">
                        <span className="openings-badge">{company.totalOpenings}+ Open Positions</span>
                        <span className="location-text">
                          <FiMapPin /> {company.location}
                        </span>
                      </div>
                    </div>
                    <div className="expand-icon">
                      <FiArrowRight className={selectedCompany?.id === company.id ? 'rotated' : ''} />
                    </div>
                  </div>
                </div>

                {selectedCompany?.id === company.id && (
                  <div className="positions-list">
                    <h3>Available Positions at {company.name}</h3>
                    {company.positions.map((position) => (
                      <div key={position.id} className="position-card">
                        <div className="position-content">
                          <h4>{position.title}</h4>
                          <div className="position-meta">
                            <span className="department-badge">{position.department}</span>
                            <span><FiMapPin /> {position.location}</span>
                            <span><FiBriefcase /> {position.experience}</span>
                          </div>
                          <div className="position-footer">
                            <span className="salary">{position.salary}</span>
                            <span className="job-type">{position.type}</span>
                          </div>
                        </div>
                        <button 
                          className="btn-apply"
                          onClick={() => handleApplyClick(company.name, position)}
                        >
                          Apply Now
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Companies;