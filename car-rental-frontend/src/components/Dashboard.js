import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div>
      <nav className="navbar">
        <div className="navbar-content">
          <h1>Car Rental System</h1>
          <nav>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/cars">Browse Cars</Link>
            <Link to="/bookings">My Bookings</Link>
            <button onClick={handleLogout} className="btn btn-secondary" style={{width: 'auto', padding: '8px 16px'}}>
              Logout
            </button>
          </nav>
        </div>
      </nav>

      <div className="container">
        <div className="card">
          <h2>Welcome to Car Rental Dashboard</h2>
          <p>Manage your car rentals with ease.</p>
          
          <div className="dashboard-grid">
            <div className="dashboard-card">
              <h3>Browse Cars</h3>
              <p>View available cars for rent</p>
              <Link to="/cars" className="btn">View Cars</Link>
            </div>
            
            <div className="dashboard-card">
              <h3>My Bookings</h3>
              <p>Check your booking history</p>
              <Link to="/bookings" className="btn">View Bookings</Link>
            </div>
            
            <div className="dashboard-card" style={{backgroundColor: '#fff5f5', border: '2px solid #ffcdd2'}}>
              <h3 style={{color: '#d32f2f'}}>Admin Access</h3>
              <p>Administrator login portal</p>
              <Link to="/admin-login" className="btn" style={{backgroundColor: '#d32f2f'}}>Admin Login</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;