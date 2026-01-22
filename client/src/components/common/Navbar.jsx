import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-content">
          <Link to="/" className="navbar-logo">
            <h2>Job Portal</h2>
          </Link>

          <ul className="navbar-menu">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/jobs">Jobs</Link></li>
            <li><Link to="/companies">Companies</Link></li>

            {!user ? (
              <>
                <li><Link to="/login">Login</Link></li>
                <li><Link to="/register" className="btn btn-primary">Register</Link></li>
              </>
            ) : (
              <>
                <li><Link to={`/${user.role}/dashboard`}>Dashboard</Link></li>
                {user.role === 'jobseeker' && (
                  <li><Link to="/jobseeker/applications">Applications</Link></li>
                )}
                {user.role === 'employer' && (
                  <li><Link to="/employer/post-job">Post Job</Link></li>
                )}
                <li><Link to={`/${user.role}/profile`}>Profile</Link></li>
                <li>
                  <button onClick={handleLogout} className="btn btn-outline">
                    Logout
                  </button>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;