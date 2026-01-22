import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import Loader from '../../components/common/Loader';
import { applicationService } from '../../services/applicationService';
import { toast } from 'react-toastify';
import './Candidates.css';

const Candidates = () => {
  const [searchParams] = useSearchParams();
  const jobId = searchParams.get('job');
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (jobId) {
      fetchApplications();
    }
  }, [jobId]);

  const fetchApplications = async () => {
    try {
      const data = await applicationService.getApplicationsByJob(jobId);
      setApplications(data);
    } catch (error) {
      toast.error('Failed to fetch applications');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (applicationId, status) => {
    try {
      await applicationService.updateApplicationStatus(applicationId, status);
      toast.success(`Application ${status} successfully`);
      fetchApplications();
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  if (loading) return <Loader />;

  return (
    <>
      <Navbar />
      <div className="candidates-page">
        <div className="container">
          <h1>Job Candidates</h1>

          {applications.length === 0 ? (
            <div className="no-data">
              <p>No applications received yet</p>
            </div>
          ) : (
            <div className="candidates-list">
              {applications.map((app) => (
                <div key={app._id} className="candidate-card">
                  <div className="candidate-info">
                    <h3>{app.applicant?.name}</h3>
                    <p>{app.applicant?.email}</p>
                    <p className="applied-date">
                      Applied on {new Date(app.appliedAt).toLocaleDateString()}
                    </p>
                    {app.coverLetter && (
                      <div className="cover-letter">
                        <h4>Cover Letter:</h4>
                        <p>{app.coverLetter}</p>
                      </div>
                    )}
                  </div>

                  <div className="candidate-actions">
                    <span className={`status-badge ${app.status}`}>
                      {app.status}
                    </span>

                    {app.resumeUrl && (
                      <a
                        href={app.resumeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline btn-sm"
                      >
                        View Resume
                      </a>
                    )}

                    {app.status === 'pending' && (
                      <>
                        <button
                          onClick={() => handleStatusUpdate(app._id, 'shortlisted')}
                          className="btn btn-secondary btn-sm"
                        >
                          Shortlist
                        </button>
                        <button
                          onClick={() => handleStatusUpdate(app._id, 'rejected')}
                          className="btn btn-danger btn-sm"
                        >
                          Reject
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Candidates;