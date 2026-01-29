import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [stats, setStats] = useState({});
  const [activeTab, setActiveTab] = useState('users');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadAdminData();
  }, []);

  const loadAdminData = () => {
    // Get registered users from localStorage (if any)
    const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    
    // Get all bookings from localStorage
    const allBookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    
    // Demo admin data with more details
    const demoUsers = [
      { 
        id: 1, 
        email: 'admin@carrental.com', 
        firstName: 'Admin', 
        lastName: 'User', 
        role: 'ADMIN',
        joinDate: '2024-01-01',
        lastLogin: '2024-01-29',
        status: 'Active',
        totalBookings: 0
      },
      { 
        id: 2, 
        email: 'user@example.com', 
        firstName: 'John', 
        lastName: 'Doe', 
        role: 'USER',
        joinDate: '2024-01-15',
        lastLogin: '2024-01-28',
        status: 'Active',
        totalBookings: allBookings.filter(b => b.userEmail === 'user@example.com').length
      },
      { 
        id: 3, 
        email: 'jane@example.com', 
        firstName: 'Jane', 
        lastName: 'Smith', 
        role: 'USER',
        joinDate: '2024-01-20',
        lastLogin: '2024-01-27',
        status: 'Active',
        totalBookings: allBookings.filter(b => b.userEmail === 'jane@example.com').length
      },
      ...registeredUsers.map((user, index) => ({
        id: index + 4,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: 'USER',
        joinDate: user.joinDate || '2024-01-29',
        lastLogin: 'Today',
        status: 'Active',
        totalBookings: allBookings.filter(b => b.userEmail === user.email).length
      }))
    ];

    // Enhanced bookings with user details
    const enhancedBookings = allBookings.map(booking => {
      const user = demoUsers.find(u => u.email === booking.userEmail) || 
                   { firstName: 'Unknown', lastName: 'User', email: booking.userEmail || 'unknown@example.com' };
      return {
        ...booking,
        userName: `${user.firstName} ${user.lastName}`,
        userEmail: user.email
      };
    });

    const demoStats = {
      totalUsers: demoUsers.length,
      adminUsers: demoUsers.filter(u => u.role === 'ADMIN').length,
      regularUsers: demoUsers.filter(u => u.role === 'USER').length,
      activeUsers: demoUsers.filter(u => u.status === 'Active').length,
      totalBookings: allBookings.length,
      totalRevenue: allBookings
        .filter(b => b.status === 'PAID')
        .reduce((sum, b) => sum + b.totalAmount, 0)
    };

    setUsers(demoUsers);
    setBookings(enhancedBookings);
    setStats(demoStats);
    setLoading(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userRole');
    navigate('/login');
  };

  if (loading) return <div className="loading">Loading admin dashboard...</div>;

  return (
    <div>
      <nav className="navbar">
        <div className="navbar-content">
          <h1>Car Rental Admin</h1>
          <nav>
            <Link to="/admin">Admin Dashboard</Link>
            <Link to="/dashboard">User Dashboard</Link>
            <button onClick={handleLogout} className="btn btn-secondary" style={{width: 'auto', padding: '8px 16px'}}>
              Logout
            </button>
          </nav>
        </div>
      </nav>

      <div className="container">
        <div className="card">
          <h2>Admin Dashboard</h2>
          
          <div className="dashboard-grid" style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '30px'}}>
            <div className="dashboard-card" style={{padding: '20px', backgroundColor: '#f0f8ff', borderRadius: '8px', textAlign: 'center'}}>
              <h3 style={{color: '#2196F3', margin: '0 0 10px 0'}}>{stats.totalUsers}</h3>
              <p>Total Users</p>
            </div>
            
            <div className="dashboard-card" style={{padding: '20px', backgroundColor: '#f0fff0', borderRadius: '8px', textAlign: 'center'}}>
              <h3 style={{color: '#4CAF50', margin: '0 0 10px 0'}}>{stats.activeUsers}</h3>
              <p>Active Users</p>
            </div>
            
            <div className="dashboard-card" style={{padding: '20px', backgroundColor: '#fff0f0', borderRadius: '8px', textAlign: 'center'}}>
              <h3 style={{color: '#f44336', margin: '0 0 10px 0'}}>{stats.totalBookings}</h3>
              <p>Total Bookings</p>
            </div>
            
            <div className="dashboard-card" style={{padding: '20px', backgroundColor: '#fff8f0', borderRadius: '8px', textAlign: 'center'}}>
              <h3 style={{color: '#FF9800', margin: '0 0 10px 0'}}>${stats.totalRevenue}</h3>
              <p>Total Revenue</p>
            </div>
          </div>

          <div style={{marginBottom: '20px'}}>
            <button 
              onClick={() => setActiveTab('users')} 
              className="btn" 
              style={{
                marginRight: '10px',
                backgroundColor: activeTab === 'users' ? '#2196F3' : '#f5f5f5',
                color: activeTab === 'users' ? 'white' : '#333'
              }}
            >
              User Management
            </button>
            <button 
              onClick={() => setActiveTab('bookings')} 
              className="btn"
              style={{
                backgroundColor: activeTab === 'bookings' ? '#2196F3' : '#f5f5f5',
                color: activeTab === 'bookings' ? 'white' : '#333'
              }}
            >
              All Bookings
            </button>
          </div>
          {activeTab === 'users' && (
            <div>
              <h3>User Management</h3>
              <div style={{overflowX: 'auto'}}>
                <table style={{width: '100%', borderCollapse: 'collapse', marginTop: '15px'}}>
                  <thead>
                    <tr style={{backgroundColor: '#f5f5f5'}}>
                      <th style={{padding: '12px', textAlign: 'left', border: '1px solid #ddd'}}>ID</th>
                      <th style={{padding: '12px', textAlign: 'left', border: '1px solid #ddd'}}>Name</th>
                      <th style={{padding: '12px', textAlign: 'left', border: '1px solid #ddd'}}>Email</th>
                      <th style={{padding: '12px', textAlign: 'left', border: '1px solid #ddd'}}>Role</th>
                      <th style={{padding: '12px', textAlign: 'left', border: '1px solid #ddd'}}>Join Date</th>
                      <th style={{padding: '12px', textAlign: 'left', border: '1px solid #ddd'}}>Last Login</th>
                      <th style={{padding: '12px', textAlign: 'left', border: '1px solid #ddd'}}>Status</th>
                      <th style={{padding: '12px', textAlign: 'left', border: '1px solid #ddd'}}>Bookings</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map(user => (
                      <tr key={user.id} style={{backgroundColor: user.id % 2 === 0 ? '#f9f9f9' : 'white'}}>
                        <td style={{padding: '12px', border: '1px solid #ddd'}}>{user.id}</td>
                        <td style={{padding: '12px', border: '1px solid #ddd', fontWeight: '500'}}>{user.firstName} {user.lastName}</td>
                        <td style={{padding: '12px', border: '1px solid #ddd'}}>{user.email}</td>
                        <td style={{padding: '12px', border: '1px solid #ddd'}}>
                          <span style={{
                            padding: '4px 8px',
                            borderRadius: '4px',
                            fontSize: '12px',
                            fontWeight: 'bold',
                            backgroundColor: user.role === 'ADMIN' ? '#ffebee' : '#e8f5e8',
                            color: user.role === 'ADMIN' ? '#c62828' : '#2e7d32'
                          }}>
                            {user.role}
                          </span>
                        </td>
                        <td style={{padding: '12px', border: '1px solid #ddd'}}>{new Date(user.joinDate).toLocaleDateString()}</td>
                        <td style={{padding: '12px', border: '1px solid #ddd'}}>{user.lastLogin === 'Today' ? 'Today' : new Date(user.lastLogin).toLocaleDateString()}</td>
                        <td style={{padding: '12px', border: '1px solid #ddd'}}>
                          <span style={{
                            padding: '4px 8px',
                            borderRadius: '4px',
                            fontSize: '12px',
                            fontWeight: 'bold',
                            backgroundColor: user.status === 'Active' ? '#e8f5e8' : '#ffebee',
                            color: user.status === 'Active' ? '#2e7d32' : '#c62828'
                          }}>
                            {user.status}
                          </span>
                        </td>
                        <td style={{padding: '12px', border: '1px solid #ddd', textAlign: 'center', fontWeight: '500'}}>{user.totalBookings}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'bookings' && (
            <div>
              <h3>All Bookings</h3>
              {bookings.length === 0 ? (
                <p style={{textAlign: 'center', color: '#666', padding: '40px'}}>No bookings found.</p>
              ) : (
                <div style={{overflowX: 'auto'}}>
                  <table style={{width: '100%', borderCollapse: 'collapse', marginTop: '15px'}}>
                    <thead>
                      <tr style={{backgroundColor: '#f5f5f5'}}>
                        <th style={{padding: '12px', textAlign: 'left', border: '1px solid #ddd'}}>Booking ID</th>
                        <th style={{padding: '12px', textAlign: 'left', border: '1px solid #ddd'}}>User</th>
                        <th style={{padding: '12px', textAlign: 'left', border: '1px solid #ddd'}}>Email</th>
                        <th style={{padding: '12px', textAlign: 'left', border: '1px solid #ddd'}}>Car</th>
                        <th style={{padding: '12px', textAlign: 'left', border: '1px solid #ddd'}}>Start Date</th>
                        <th style={{padding: '12px', textAlign: 'left', border: '1px solid #ddd'}}>End Date</th>
                        <th style={{padding: '12px', textAlign: 'left', border: '1px solid #ddd'}}>Status</th>
                        <th style={{padding: '12px', textAlign: 'left', border: '1px solid #ddd'}}>Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      {bookings.map(booking => (
                        <tr key={booking.id} style={{backgroundColor: booking.id % 2 === 0 ? '#f9f9f9' : 'white'}}>
                          <td style={{padding: '12px', border: '1px solid #ddd', fontWeight: '500'}}>#{booking.id}</td>
                          <td style={{padding: '12px', border: '1px solid #ddd'}}>{booking.userName}</td>
                          <td style={{padding: '12px', border: '1px solid #ddd', fontSize: '14px'}}>{booking.userEmail}</td>
                          <td style={{padding: '12px', border: '1px solid #ddd', fontWeight: '500'}}>{booking.car?.make} {booking.car?.model}</td>
                          <td style={{padding: '12px', border: '1px solid #ddd'}}>{new Date(booking.startDate).toLocaleDateString()}</td>
                          <td style={{padding: '12px', border: '1px solid #ddd'}}>{new Date(booking.endDate).toLocaleDateString()}</td>
                          <td style={{padding: '12px', border: '1px solid #ddd'}}>
                            <span style={{
                              padding: '4px 8px',
                              borderRadius: '4px',
                              fontSize: '12px',
                              fontWeight: 'bold',
                              backgroundColor: 
                                booking.status === 'PAID' ? '#e8f5e8' : 
                                booking.status === 'CONFIRMED' ? '#e3f2fd' : 
                                booking.status === 'PENDING_PAYMENT' ? '#fff3e0' : '#ffebee',
                              color: 
                                booking.status === 'PAID' ? '#2e7d32' : 
                                booking.status === 'CONFIRMED' ? '#1976d2' : 
                                booking.status === 'PENDING_PAYMENT' ? '#f57c00' : '#c62828'
                            }}>
                              {booking.status}
                            </span>
                          </td>
                          <td style={{padding: '12px', border: '1px solid #ddd', fontWeight: '500', textAlign: 'right'}}>${booking.totalAmount}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;