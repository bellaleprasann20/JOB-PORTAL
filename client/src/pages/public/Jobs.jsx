import { useState, useEffect } from 'react';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import JobList from '../../components/jobs/JobList';
import Loader from '../../components/common/Loader';
import { jobService } from '../../services/jobService';
import { toast } from 'react-toastify';
import './Jobs.css';

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    location: '',
    type: '',
  });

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

  return (
    <>
      <Navbar />
      <div className="jobs-page">
        <div className="container">
          <h1 className="page-title">Find Your Perfect Job</h1>

          <form className="filters-form" onSubmit={handleSearch}>
            <input
              type="text"
              name="search"
              placeholder="Job title or keyword"
              className="form-input"
              value={filters.search}
              onChange={handleFilterChange}
            />
            <input
              type="text"
              name="location"
              placeholder="Location"
              className="form-input"
              value={filters.location}
              onChange={handleFilterChange}
            />
            <select
              name="type"
              className="form-select"
              value={filters.type}
              onChange={handleFilterChange}
            >
              <option value="">All Types</option>
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="Contract">Contract</option>
              <option value="Internship">Internship</option>
            </select>
            <button type="submit" className="btn btn-primary">
              Search
            </button>
          </form>

          {loading ? <Loader /> : <JobList jobs={jobs} />}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Jobs;