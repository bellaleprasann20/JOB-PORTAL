import { useState, useEffect } from 'react';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import { applicationService } from '../../services/applicationService';
import { jobService } from '../../services/jobService';
import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';
import { FiBriefcase, FiFileText, FiCheckCircle, FiClock } from 'react-icons/fi';
import './Dashboard.css';

const JobSeekerDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalApplications: 0,
    pending: 0,
    shortlisted: 0,
    rejected: 0,
  });
  const [recentApplications, setRecentApplications] = useState([]);
  const [recommendedJobs, setRecommendedJobs] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const applications = await applicationService.getMyApplications();
      setRecentApplications(applications.slice(0, 5));

      const stats = {
        totalApplications: applications.length,
        pending: applications.filter(app => app.status === 'pending').length,
        shortlisted: applications.filter(app => app.status === 'shortlisted').length,
        rejected: applications.filter(app => app.status === 'rejected').length,
      };
      setStats(stats);

      const jobs = await jobService.getAllJobs({ limit: 4 });
      setRecommendedJobs(jobs);
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    }
  };

  return (
    <>
      <Navbar />
      <div className="dashboard">
        <div className="container">
          <h1>Welcome back, {user?.name}!</h1>

          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon blue">
                <FiFileText />
              </div>
              <div className="stat-info">
                <h3>{stats.totalApplications}</h3>
                <p>Total Applications</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon yellow">
                <FiClock />
              </div>
              <div className="stat-info">
                <h3>{stats.pending}</h3>
                <p>Pending</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon green">
                <FiCheckCircle />
              </div>
              <div className="stat-info">
                <h3>{stats.shortlisted}</h3>
                <p>Shortlisted</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon red">
                <FiBriefcase />
              </div>
              <div className="stat-info">
                <h3>{stats.rejected}</h3>
                <p>Rejected</p>
              </div>
            </div>
          </div>

          <div className="dashboard-grid">
            <div className="dashboard-section">
              <div className="section-header">
                <h2>Recent Applications</h2>
                <Link to="/jobseeker/applications" className="btn btn-outline">
                  View All
                </Link>
              </div>
              <div className="applications-list">
                {recentApplications.map((app) => (
                  <div key={app._id} className="application-item">
                    <div>
                      <h4>{app.job?.title}</h4>
                      <p>{app.job?.company}</p>
                    </div>
                    <span className={`status-badge ${app.status}`}>
                      {app.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="dashboard-section">
              <h2>Recommended Jobs</h2>
              <div className="jobs-list">
                {recommendedJobs.map((job) => (
                  <div key={job._id} className="job-item">
                    <h4>{job.title}</h4>
                    <p>{job.company}</p>
                    <Link to={`/jobs/${job._id}`} className="btn btn-primary btn-sm">
                      View Details
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default JobSeekerDashboard;