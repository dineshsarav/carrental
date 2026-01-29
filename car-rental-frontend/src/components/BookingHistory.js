import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function BookingHistory() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    // Get bookings from localStorage
    const storedBookings = localStorage.getItem('bookings');
    const demoBookings = storedBookings ? JSON.parse(storedBookings) : [];
    setBookings(demoBookings);
    setError('');
    setLoading(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  if (loading) return <div className="loading">Loading bookings...</div>;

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
          <h2>My Bookings</h2>
          {error && <div className="error">{error}</div>}
          
          {bookings.length === 0 ? (
            <p>No bookings found.</p>
          ) : (
            <div className="car-grid">
              {bookings.map(booking => (
                <div key={booking.id} className="car-card">
                  <h3>Booking #{booking.id}</h3>
                  <p><strong>Car:</strong> {booking.car?.make} {booking.car?.model}</p>
                  <p><strong>Start Date:</strong> {new Date(booking.startDate).toLocaleDateString()}</p>
                  <p><strong>End Date:</strong> {new Date(booking.endDate).toLocaleDateString()}</p>
                  <p><strong>Status:</strong> <span style={{
                    color: booking.status === 'PAID' ? 'green' : 
                           booking.status === 'CONFIRMED' ? 'blue' : 
                           booking.status === 'PENDING_PAYMENT' ? 'orange' : 
                           booking.status === 'PENDING' ? 'orange' : 'red',
                    fontWeight: 'bold'
                  }}>{booking.status}</span></p>
                  <p><strong>Total Amount:</strong> ${booking.totalAmount}</p>
                  {booking.status === 'PENDING_PAYMENT' && (
                    <Link to={`/payment/${booking.id}`} className="btn" style={{marginTop: '10px', display: 'inline-block', textDecoration: 'none'}}>
                      Pay Now
                    </Link>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default BookingHistory;