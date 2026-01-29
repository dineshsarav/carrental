import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';

function BookingForm() {
  const { carId } = useParams();
  const [car, setCar] = useState(null);
  const [formData, setFormData] = useState({
    startDate: '',
    endDate: ''
  });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchCar();
  }, [carId]);

  const fetchCar = async () => {
    // Use demo data directly to avoid 404 errors
    const demoCars = {
        1: { id: 1, make: 'Toyota', model: 'Camry', year: 2023, pricePerDay: 45, type: 'Sedan', mileage: '32 MPG' },
        2: { id: 2, make: 'Honda', model: 'Civic', year: 2022, pricePerDay: 40, type: 'Compact', mileage: '35 MPG' },
        3: { id: 3, make: 'BMW', model: 'X5', year: 2023, pricePerDay: 85, type: 'SUV', mileage: '25 MPG' },
        4: { id: 4, make: 'Mercedes', model: 'C-Class', year: 2022, pricePerDay: 75, type: 'Luxury Sedan', mileage: '28 MPG' },
        5: { id: 5, make: 'Audi', model: 'A4', year: 2023, pricePerDay: 70, type: 'Luxury Sedan', mileage: '30 MPG' },
        6: { id: 6, make: 'Ford', model: 'Mustang', year: 2023, pricePerDay: 65, type: 'Sports Car', mileage: '23 MPG' },
        7: { id: 7, make: 'Jeep', model: 'Wrangler', year: 2023, pricePerDay: 60, type: 'SUV', mileage: '22 MPG' },
        8: { id: 8, make: 'Tesla', model: 'Model 3', year: 2023, pricePerDay: 80, type: 'Electric Sedan', mileage: '130 MPGe' },
        9: { id: 9, make: 'Nissan', model: 'Altima', year: 2023, pricePerDay: 42, type: 'Sedan', mileage: '31 MPG' },
        10: { id: 10, make: 'Chevrolet', model: 'Malibu', year: 2022, pricePerDay: 38, type: 'Sedan', mileage: '29 MPG' },
        11: { id: 11, make: 'Hyundai', model: 'Elantra', year: 2023, pricePerDay: 36, type: 'Compact', mileage: '37 MPG' },
        12: { id: 12, make: 'Volkswagen', model: 'Jetta', year: 2023, pricePerDay: 44, type: 'Compact', mileage: '34 MPG' },
        13: { id: 13, make: 'Mazda', model: 'CX-5', year: 2023, pricePerDay: 55, type: 'SUV', mileage: '27 MPG' },
        14: { id: 14, make: 'Subaru', model: 'Outback', year: 2023, pricePerDay: 58, type: 'SUV', mileage: '26 MPG' },
        15: { id: 15, make: 'Kia', model: 'Optima', year: 2022, pricePerDay: 39, type: 'Sedan', mileage: '32 MPG' },
        16: { id: 16, make: 'Lexus', model: 'ES 350', year: 2023, pricePerDay: 78, type: 'Luxury Sedan', mileage: '28 MPG' },
        17: { id: 17, make: 'Cadillac', model: 'XT5', year: 2023, pricePerDay: 82, type: 'Luxury SUV', mileage: '24 MPG' },
        18: { id: 18, make: 'Infiniti', model: 'Q50', year: 2023, pricePerDay: 72, type: 'Luxury Sedan', mileage: '26 MPG' },
        19: { id: 19, make: 'Acura', model: 'TLX', year: 2023, pricePerDay: 68, type: 'Luxury Sedan', mileage: '29 MPG' },
        20: { id: 20, make: 'Genesis', model: 'G90', year: 2023, pricePerDay: 95, type: 'Luxury Sedan', mileage: '25 MPG' }
      };
    setCar(demoCars[carId] || demoCars[1]);
    setError('');
    setLoading(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    // Calculate total amount
    const startDate = new Date(formData.startDate);
    const endDate = new Date(formData.endDate);
    const days = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24));
    const totalAmount = days * car.pricePerDay;

    // Create new booking
    const newBooking = {
      id: Date.now(),
      car: { make: car.make, model: car.model },
      startDate: formData.startDate,
      endDate: formData.endDate,
      status: 'PENDING_PAYMENT',
      totalAmount: totalAmount,
      userEmail: localStorage.getItem('currentUserEmail') || 'user@example.com'
    };

    // Get existing bookings from localStorage
    const existingBookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    
    // Add new booking
    existingBookings.push(newBooking);
    
    // Save to localStorage
    localStorage.setItem('bookings', JSON.stringify(existingBookings));

    setSuccess('Booking created successfully! Redirecting to payment...');
    setTimeout(() => navigate(`/payment/${newBooking.id}`), 2000);
    setSubmitting(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  if (loading) return <div className="loading">Loading...</div>;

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
          <h2>Book Car</h2>
          
          {car && (
            <div className="car-card" style={{marginBottom: '20px'}}>
              <h3>{car.make} {car.model}</h3>
              <p><strong>Year:</strong> {car.year}</p>
              <p><strong>Type:</strong> {car.type}</p>
              <p><strong>Mileage:</strong> {car.mileage}</p>
              <p><strong>Rent:</strong> ${car.pricePerDay}/day</p>
            </div>
          )}

          {error && <div className="error">{error}</div>}
          {success && <div className="success">{success}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Start Date:</label>
              <input
                type="date"
                value={formData.startDate}
                onChange={(e) => setFormData({...formData, startDate: e.target.value})}
                required
              />
            </div>

            <div className="form-group">
              <label>End Date:</label>
              <input
                type="date"
                value={formData.endDate}
                onChange={(e) => setFormData({...formData, endDate: e.target.value})}
                required
              />
            </div>

            <button type="submit" className="btn" disabled={submitting}>
              {submitting ? 'Booking...' : 'Book Car'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default BookingForm;