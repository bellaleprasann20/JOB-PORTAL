import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Public Pages
import Home from './pages/public/Home';
import Jobs from './pages/public/Jobs';
import JobDetails from './pages/public/JobDetails';
import Companies from './pages/public/Companies';
import Apply from './pages/public/Apply';

// Auth Pages
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';

// JobSeeker Pages
import JobSeekerDashboard from './pages/jobseeker/Dashboard';
import Applications from './pages/jobseeker/Applications';
import Profile from './pages/jobseeker/Profile';

// Employer Pages
import EmployerDashboard from './pages/employer/Dashboard';
import PostJob from './pages/employer/PostJob';
import Candidates from './pages/employer/Candidates';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import Users from './pages/admin/Users';
import AdminJobs from './pages/admin/Jobs';

// Routes
import ProtectedRoute from './routes/ProtectedRoute';
import { useAuth } from './context/AuthContext';

function App() {
  const { user } = useAuth();

  return (
    <BrowserRouter>
      <ToastContainer position="top-right" autoClose={3000} />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/jobs/:id" element={<JobDetails />} />
        <Route path="/companies" element={<Companies />} />
        <Route path="/apply/:positionId" element={<Apply />} />

        {/* Auth Routes */}
        <Route 
          path="/login" 
          element={user ? <Navigate to={`/${user.role}/dashboard`} /> : <Login />} 
        />
        <Route 
          path="/register" 
          element={user ? <Navigate to={`/${user.role}/dashboard`} /> : <Register />} 
        />

        {/* JobSeeker Routes */}
        <Route
          path="/jobseeker/dashboard"
          element={
            <ProtectedRoute allowedRoles={['jobseeker']}>
              <JobSeekerDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/jobseeker/applications"
          element={
            <ProtectedRoute allowedRoles={['jobseeker']}>
              <Applications />
            </ProtectedRoute>
          }
        />
        <Route
          path="/jobseeker/profile"
          element={
            <ProtectedRoute allowedRoles={['jobseeker']}>
              <Profile />
            </ProtectedRoute>
          }
        />

        {/* Employer Routes */}
        <Route
          path="/employer/dashboard"
          element={
            <ProtectedRoute allowedRoles={['employer']}>
              <EmployerDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/employer/post-job"
          element={
            <ProtectedRoute allowedRoles={['employer']}>
              <PostJob />
            </ProtectedRoute>
          }
        />
        <Route
          path="/employer/candidates"
          element={
            <ProtectedRoute allowedRoles={['employer']}>
              <Candidates />
            </ProtectedRoute>
          }
        />

        {/* Admin Routes */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/users"
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <Users />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/jobs"
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminJobs />
            </ProtectedRoute>
          }
        />

        {/* 404 Route */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;