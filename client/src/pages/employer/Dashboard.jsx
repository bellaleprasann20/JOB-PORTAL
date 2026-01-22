import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import { jobService } from '../../services/jobService';
import { useAuth } from '../../context/AuthContext';
import { FiBriefcase, FiUsers, FiEye, FiCheckCircle } from 'react-icons/fi';
import './EmployerDashboard.css';

const EmployerDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalJobs: 0,
    activeJobs: 0,
    totalApplicants: 0,
    shortlisted: 0,
  });
  const [recentJobs, setRecentJobs] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const jobs = await jobService.getMyJobs();
      setRecentJobs(jobs.slice(0, 5));

      const totalApplicants = jobs.reduce((sum, job) => sum + (job.applicants?.length || 0), 0);
      
      setStats({
        totalJobs: jobs.length,
        activeJobs: jobs.filter(job => job.status === 'open').length,
        totalApplicants,
        shortlisted: 0,
      });
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    }
  };

  return (
    <>
      <Navbar />
      <div className="dashboard">
        <div className="container">
          <div className="dashboard-header">
            <h1>Employer Dashboard</h1>
            <Link to="/employer/post-job" className="btn btn-primary">
              Post New Job
            </Link>
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon blue">
                <FiBriefcase />
              </div>
              <div className="stat-info">
                <h3>{stats.totalJobs}</h3>
                <p>Total Jobs</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon green">
                <FiCheckCircle />
              </div>
              <div className="stat-info">
                <h3>{stats.activeJobs}</h3>
                <p>Active Jobs</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon yellow">
                <FiUsers />
              </div>
              <div className="stat-info">
                <h3>{stats.totalApplicants}</h3>
                <p>Total Applicants</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon purple">
                <FiEye />
              </div>
              <div className="stat-info">
                <h3>{stats.shortlisted}</h3>
                <p>Shortlisted</p>
              </div>
            </div>
          </div>

          <div className="recent-jobs-section">
            <h2>Recent Job Postings</h2>
            <div className="jobs-table">
              <table>
                <thead>
                  <tr>
                    <th>Job Title</th>
                    <th>Location</th>
                    <th>Type</th>
                    <th>Applicants</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {recentJobs.map((job) => (
                    <tr key={job._id}>
                      <td>{job.title}</td>
                      <td>{job.location}</td>
                      <td>{job.type}</td>
                      <td>{job.applicants?.length || 0}</td>
                      <td>
                        <span className={`status-badge ${job.status}`}>
                          {job.status}
                        </span>
                      </td>
                      <td>
                        <Link to={`/employer/candidates?job=${job._id}`} className="btn btn-sm btn-outline">
                          View Candidates
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default EmployerDashboard;