import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import JobList from '../../components/jobs/JobList';
import Loader from '../../components/common/Loader';
import { jobService } from '../../services/jobService';
import { toast } from 'react-toastify';
import { FiSearch, FiMapPin, FiTrendingUp } from 'react-icons/fi';
import './Jobs.css';

const Jobs = () => {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    location: '',
    type: '',
  });

  // Mock data for Top Hiring Companies
  const topHiringCompanies = [
    { name: 'Google', roles: '45+ Openings', logo: 'https://logo.clearbit.com/google.com' },
    { name: 'Amazon', roles: '120+ Openings', logo: 'https://logo.clearbit.com/amazon.com' },
    { name: 'Microsoft', roles: '30+ Openings', logo: 'https://logo.clearbit.com/microsoft.com' },
    { name: 'Netflix', roles: '12+ Openings', logo: 'https://logo.clearbit.com/netflix.com' },
  ];

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const data = await jobService.getAllJobs(filters);
      setJobs(data);
    } catch (error) {
      toast.error('Failed to fetch jobs');
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setLoading(true);
    fetchJobs();
  };

  // Helper to filter jobs when clicking a company in the sidebar
  const handleCompanyClick = (companyName) => {
    const newFilters = { ...filters, search: companyName };
    setFilters(newFilters);
    setLoading(true);
    // This triggers a refresh of the job list for that company
    jobService.getAllJobs(newFilters).then(data => {
      setJobs(data);
      setLoading(false);
    });
  };

  return (
    <>
      <Navbar />
      <div className="jobs-page">
        {/* Hero Section */}
        <section className="jobs-hero">
          <div className="container">
            <h1>Explore 5000+ Software Engineering Roles</h1>
            <p>From startups to FAANG, find your next SDE, Frontend, or Backend opportunity.</p>
            
            <form className="search-bar-container" onSubmit={handleSearch}>
              <div className="input-group">
                <FiSearch className="input-icon" />
                <input
                  type="text"
                  name="search"
                  placeholder="e.g. SDE II, React Developer"
                  value={filters.search}
                  onChange={handleFilterChange}
                />
              </div>
              <div className="input-group">
                <FiMapPin className="input-icon" />
                <input
                  type="text"
                  name="location"
                  placeholder="Remote or City"
                  value={filters.location}
                  onChange={handleFilterChange}
                />
              </div>
              <button type="submit" className="btn-search">Search Jobs</button>
            </form>
          </div>
        </section>

        <div className="container main-layout">
          {/* Main Job Feed */}
          <main className="job-feed">
            <div className="feed-header">
              <h2>Recent Openings</h2>
              <div className="quick-filters">
                <select name="type" value={filters.type} onChange={handleFilterChange}>
                  <option value="">Job Type</option>
                  <option value="Full-time">Full-time</option>
                  <option value="Contract">Contract</option>
                  <option value="Internship">Internship</option>
                </select>
              </div>
            </div>

            {loading ? (
              <Loader />
            ) : (
              /* Ensure JobList items are clickable and lead to /jobs/:id */
              <JobList jobs={jobs} />
            )}
          </main>

          {/* Sidebar: Top Hiring Companies */}
          <aside className="jobs-sidebar">
            <div className="sidebar-card">
              <h3><FiTrendingUp /> Top Hiring Now</h3>
              <div className="company-grid">
                {topHiringCompanies.map((comp, index) => (
                  <div 
                    key={index} 
                    className="company-item sidebar-clickable"
                    onClick={() => handleCompanyClick(comp.name)}
                    title={`View jobs at ${comp.name}`}
                  >
                    <img src={comp.logo} alt={comp.name} />
                    <div className="comp-text">
                      <span className="comp-name">{comp.name}</span>
                      <span className="comp-roles">{comp.roles}</span>
                    </div>
                  </div>
                ))}
              </div>
              <button className="btn-text" onClick={() => handleCompanyClick('')}>
                View all companies →
              </button>
            </div>

            <div className="sidebar-promo">
              <h4>Build your SDE Profile</h4>
              <p>Top companies look for developers with completed profiles.</p>
              <Link to="/profile" className="btn-outline-sm">Update Profile</Link>
            </div>
          </aside>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Jobs;