import { useState, useEffect } from 'react';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import { FiUsers, FiBriefcase, FiFileText, FiTrendingUp } from 'react-icons/fi';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalJobs: 0,
    totalApplications: 0,
    activeUsers: 0,
  });

  useEffect(() => {
    // Fetch admin stats - implement API call
    setStats({
      totalUsers: 150,
      totalJobs: 45,
      totalApplications: 320,
      activeUsers: 98,
    });
  }, []);

  return (
    <>
      <Navbar />
      <div className="dashboard">
        <div className="container">
          <h1>Admin Dashboard</h1>

          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon blue">
                <FiUsers />
              </div>
              <div className="stat-info">
                <h3>{stats.totalUsers}</h3>
                <p>Total Users</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon green">
                <FiBriefcase />
              </div>
              <div className="stat-info">
                <h3>{stats.totalJobs}</h3>
                <p>Total Jobs</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon yellow">
                <FiFileText />
              </div>
              <div className="stat-info">
                <h3>{stats.totalApplications}</h3>
                <p>Applications</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon purple">
                <FiTrendingUp />
              </div>
              <div className="stat-info">
                <h3>{stats.activeUsers}</h3>
                <p>Active Users</p>
              </div>
            </div>
          </div>

          <div className="admin-sections">
            <div className="admin-section">
              <h2>Quick Actions</h2>
              <div className="quick-actions">
                <a href="/admin/users" className="action-card">
                  <FiUsers />
                  <span>Manage Users</span>
                </a>
                <a href="/admin/jobs" className="action-card">
                  <FiBriefcase />
                  <span>Manage Jobs</span>
                </a>
                <a href="/admin/reports" className="action-card">
                  <FiFileText />
                  <span>View Reports</span>
                </a>
              </div>
            </div>

            <div className="admin-section">
              <h2>Recent Activity</h2>
              <div className="activity-list">
                <div className="activity-item">
                  <p>New user registration: john@example.com</p>
                  <span>2 hours ago</span>
                </div>
                <div className="activity-item">
                  <p>New job posted: Senior Developer at TechCorp</p>
                  <span>5 hours ago</span>
                </div>
                <div className="activity-item">
                  <p>Application submitted for Marketing Manager</p>
                  <span>1 day ago</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default AdminDashboard;