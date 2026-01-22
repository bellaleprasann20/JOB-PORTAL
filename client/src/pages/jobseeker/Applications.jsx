import { useState, useEffect } from 'react';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import Loader from '../../components/common/Loader';
import { applicationService } from '../../services/applicationService';
import { toast } from 'react-toastify';
import { FiCalendar, FiMapPin } from 'react-icons/fi';
import './Applications.css';

const Applications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const data = await applicationService.getMyApplications();
      setApplications(data);
    } catch (error) {
      toast.error('Failed to fetch applications');
    } finally {
      setLoading(false);
    }
  };

  const handleWithdraw = async (id) => {
    if (!window.confirm('Are you sure you want to withdraw this application?')) {
      return;
    }

    try {
      await applicationService.withdrawApplication(id);
      toast.success('Application withdrawn successfully');
      fetchApplications();
    } catch (error) {
      toast.error('Failed to withdraw application');
    }
  };

  const filteredApplications = applications.filter(app => {
    if (filter === 'all') return true;
    return app.status === filter;
  });

  return (
    <>
      <Navbar />
      <div className="applications-page">
        <div className="container">
          <h1>My Applications</h1>

          <div className="filter-tabs">
            <button
              className={filter === 'all' ? 'active' : ''}
              onClick={() => setFilter('all')}
            >
              All ({applications.length})
            </button>
            <button
              className={filter === 'pending' ? 'active' : ''}
              onClick={() => setFilter('pending')}
            >
              Pending
            </button>
            <button
              className={filter === 'shortlisted' ? 'active' : ''}
              onClick={() => setFilter('shortlisted')}
            >
              Shortlisted
            </button>
            <button
              className={filter === 'rejected' ? 'active' : ''}
              onClick={() => setFilter('rejected')}
            >
              Rejected
            </button>
          </div>

          {loading ? (
            <Loader />
          ) : (
            <div className="applications-list">
              {filteredApplications.length === 0 ? (
                <div className="no-data">
                  <p>No applications found</p>
                </div>
              ) : (
                filteredApplications.map((app) => (
                  <div key={app._id} className="application-card">
                    <div className="application-content">
                      <h3>{app.job?.title}</h3>
                      <p className="company">{app.job?.company}</p>
                      
                      <div className="application-meta">
                        <span>
                          <FiMapPin /> {app.job?.location}
                        </span>
                        <span>
                          <FiCalendar /> Applied on {new Date(app.appliedAt).toLocaleDateString()}
                        </span>
                      </div>

                      <span className={`status-badge ${app.status}`}>
                        {app.status}
                      </span>
                    </div>

                    <div className="application-actions">
                      {app.status === 'pending' && (
                        <button
                          onClick={() => handleWithdraw(app._id)}
                          className="btn btn-danger btn-sm"
                        >
                          Withdraw
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Applications;