import { Link } from 'react-router-dom';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import './Home.css';

const Home = () => {
  return (
    <>
      <Navbar />
      <div className="home">
        <section className="hero">
          <div className="container">
            <div className="hero-content">
              <h1>Find Your Dream Job Today</h1>
              <p>Connect with top employers and discover opportunities that match your skills</p>
              <div className="hero-buttons">
                <Link to="/jobs" className="btn btn-primary btn-lg">
                  Browse Jobs
                </Link>
                <Link to="/register" className="btn btn-outline btn-lg">
                  Get Started
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="features">
          <div className="container">
            <h2 className="section-title">Why Choose Us</h2>
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon">🎯</div>
                <h3>Smart Matching</h3>
                <p>Our AI-powered system matches you with the most relevant job opportunities</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">🚀</div>
                <h3>Easy Apply</h3>
                <p>Apply to multiple jobs with just one click using your profile</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">💼</div>
                <h3>Top Companies</h3>
                <p>Access jobs from leading companies across various industries</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">📊</div>
                <h3>Career Insights</h3>
                <p>Get personalized recommendations and career growth insights</p>
              </div>
            </div>
          </div>
        </section>

        <section className="cta">
          <div className="container">
            <div className="cta-content">
              <h2>Ready to Start Your Journey?</h2>
              <p>Join thousands of job seekers and employers on our platform</p>
              <Link to="/register" className="btn btn-primary btn-lg">
                Sign Up Now
              </Link>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
};

export default Home;