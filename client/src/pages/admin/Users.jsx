import { useState, useEffect } from 'react';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import Loader from '../../components/common/Loader';
import './Users.css';

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    // Implement API call to fetch users
    setTimeout(() => {
      setUsers([
        { _id: '1', name: 'John Doe', email: 'john@example.com', role: 'jobseeker', status: 'active' },
        { _id: '2', name: 'Jane Smith', email: 'jane@example.com', role: 'employer', status: 'active' },
        { _id: '3', name: 'Bob Wilson', email: 'bob@example.com', role: 'jobseeker', status: 'inactive' },
      ]);
      setLoading(false);
    }, 1000);
  };

  const handleStatusToggle = (userId) => {
    // Implement status toggle API call
    console.log('Toggle status for user:', userId);
  };

  const handleDeleteUser = (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      // Implement delete API call
      console.log('Delete user:', userId);
    }
  };

  const filteredUsers = users.filter(user => {
    if (filter === 'all') return true;
    return user.role === filter;
  });

  if (loading) return <Loader />;

  return (
    <>
      <Navbar />
      <div className="users-page">
        <div className="container">
          <h1>User Management</h1>

          <div className="filter-tabs">
            <button
              className={filter === 'all' ? 'active' : ''}
              onClick={() => setFilter('all')}
            >
              All Users ({users.length})
            </button>
            <button
              className={filter === 'jobseeker' ? 'active' : ''}
              onClick={() => setFilter('jobseeker')}
            >
              Job Seekers
            </button>
            <button
              className={filter === 'employer' ? 'active' : ''}
              onClick={() => setFilter('employer')}
            >
              Employers
            </button>
          </div>

          <div className="users-table">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user) => (
                  <tr key={user._id}>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>
                      <span className="role-badge">{user.role}</span>
                    </td>
                    <td>
                      <span className={`status-badge ${user.status}`}>
                        {user.status}
                      </span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button
                          onClick={() => handleStatusToggle(user._id)}
                          className="btn btn-sm btn-outline"
                        >
                          {user.status === 'active' ? 'Deactivate' : 'Activate'}
                        </button>
                        <button
                          onClick={() => handleDeleteUser(user._id)}
                          className="btn btn-sm btn-danger"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Users;