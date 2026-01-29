import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';

function Payment() {
  const { bookingId } = useParams();
  const [booking, setBooking] = useState(null);
  const [paymentData, setPaymentData] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: ''
  });
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    // Get booking details from localStorage
    const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    const foundBooking = bookings.find(b => b.id === parseInt(bookingId));
    setBooking(foundBooking);
  }, [bookingId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setProcessing(true);
    setError('');

    // Simulate payment processing
    setTimeout(() => {
      if (paymentData.cardNumber && paymentData.expiryDate && paymentData.cvv && paymentData.cardholderName) {
        // Update booking status to PAID
        const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
        const updatedBookings = bookings.map(b => 
          b.id === parseInt(bookingId) ? { ...b, status: 'PAID', paymentId: 'PAY-' + Date.now() } : b
        );
        localStorage.setItem('bookings', JSON.stringify(updatedBookings));
        
        setSuccess(true);
        setTimeout(() => navigate('/bookings'), 2000);
      } else {
        setError('Please fill in all payment details');
      }
      setProcessing(false);
    }, 2000);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  if (!booking) {
    return <div className="loading">Loading booking details...</div>;
  }

  if (success) {
    return (
      <div className="container">
        <div className="card" style={{textAlign: 'center'}}>
          <h2 style={{color: 'green'}}>Payment Successful!</h2>
          <p>Your payment has been processed successfully.</p>
          <p>Redirecting to bookings...</p>
        </div>
      </div>
    );
  }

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
          <h2>Payment</h2>
          
          <div className="car-card" style={{marginBottom: '20px', backgroundColor: '#f5f5f5'}}>
            <h3>Booking Summary</h3>
            <p><strong>Car:</strong> {booking.car?.make} {booking.car?.model}</p>
            <p><strong>Dates:</strong> {new Date(booking.startDate).toLocaleDateString()} - {new Date(booking.endDate).toLocaleDateString()}</p>
            <p><strong>Total Amount:</strong> ${booking.totalAmount}</p>
            <p><strong>Status:</strong> {booking.status}</p>
          </div>

          {error && <div className="error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Cardholder Name:</label>
              <input
                type="text"
                value={paymentData.cardholderName}
                onChange={(e) => setPaymentData({...paymentData, cardholderName: e.target.value})}
                placeholder="John Doe"
                required
              />
            </div>

            <div className="form-group">
              <label>Card Number:</label>
              <input
                type="text"
                value={paymentData.cardNumber}
                onChange={(e) => setPaymentData({...paymentData, cardNumber: e.target.value})}
                placeholder="1234 5678 9012 3456"
                maxLength="19"
                required
              />
            </div>

            <div style={{display: 'flex', gap: '15px'}}>
              <div className="form-group" style={{flex: 1}}>
                <label>Expiry Date:</label>
                <input
                  type="text"
                  value={paymentData.expiryDate}
                  onChange={(e) => setPaymentData({...paymentData, expiryDate: e.target.value})}
                  placeholder="MM/YY"
                  maxLength="5"
                  required
                />
              </div>

              <div className="form-group" style={{flex: 1}}>
                <label>CVV:</label>
                <input
                  type="text"
                  value={paymentData.cvv}
                  onChange={(e) => setPaymentData({...paymentData, cvv: e.target.value})}
                  placeholder="123"
                  maxLength="3"
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn" disabled={processing} style={{width: '100%', marginTop: '20px'}}>
              {processing ? 'Processing Payment...' : `Pay $${booking.totalAmount}`}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Payment;