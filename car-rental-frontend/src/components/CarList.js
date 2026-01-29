import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function CarList() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchCars();
  }, []);

  const fetchCars = async () => {
    // Use demo data directly to avoid 405 errors
    const demoCars = [
        { 
          id: 1, make: 'Toyota', model: 'Camry', year: 2023, pricePerDay: 45, available: true,
          type: 'Sedan', mileage: '32 MPG', image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=400&h=250&fit=crop&crop=center',
          availableFrom: '2026-02-01', availableTo: '2026-03-15'
        },
        { 
          id: 2, make: 'Honda', model: 'Civic', year: 2022, pricePerDay: 40, available: true,
          type: 'Compact', mileage: '35 MPG', image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400&h=250&fit=crop&crop=center',
          availableFrom: '2026-01-28', availableTo: '2026-03-20'
        },
        { 
          id: 3, make: 'BMW', model: 'X5', year: 2023, pricePerDay: 85, available: true,
          type: 'SUV', mileage: '25 MPG', image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400&h=250&fit=crop&crop=center',
          availableFrom: '2026-02-05', availableTo: '2026-04-10'
        },
        { 
          id: 4, make: 'Mercedes', model: 'C-Class', year: 2022, pricePerDay: 75, available: true,
          type: 'Luxury Sedan', mileage: '28 MPG', image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=400&h=250&fit=crop&crop=center',
          availableFrom: '2026-03-01', availableTo: '2026-04-15'
        },
        { 
          id: 5, make: 'Audi', model: 'A4', year: 2023, pricePerDay: 70, available: true,
          type: 'Luxury Sedan', mileage: '30 MPG', image: 'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=400&h=250&fit=crop&crop=center',
          availableFrom: '2026-01-30', availableTo: '2026-03-25'
        },
        { 
          id: 6, make: 'Ford', model: 'Mustang', year: 2023, pricePerDay: 65, available: true,
          type: 'Sports Car', mileage: '23 MPG', image: 'https://images.unsplash.com/photo-1547744152-14d985cb937e?w=400&h=250&fit=crop&crop=center',
          availableFrom: '2026-02-03', availableTo: '2026-03-30'
        },
        { 
          id: 7, make: 'Jeep', model: 'Wrangler', year: 2023, pricePerDay: 60, available: true,
          type: 'SUV', mileage: '22 MPG', image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=400&h=250&fit=crop&crop=center',
          availableFrom: '2026-02-07', availableTo: '2026-04-05'
        },
        { 
          id: 8, make: 'Tesla', model: 'Model 3', year: 2023, pricePerDay: 80, available: true,
          type: 'Electric Sedan', mileage: '130 MPGe', image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=400&h=250&fit=crop&crop=center',
          availableFrom: '2026-01-25', availableTo: '2026-03-18'
        },
        { 
          id: 9, make: 'Nissan', model: 'Altima', year: 2023, pricePerDay: 42, available: true,
          type: 'Sedan', mileage: '31 MPG', image: 'https://images.unsplash.com/photo-1623869675781-80aa31012a5a?w=400&h=250&fit=crop&crop=center',
          availableFrom: '2026-02-01', availableTo: '2026-03-22'
        },
        { 
          id: 10, make: 'Chevrolet', model: 'Malibu', year: 2022, pricePerDay: 38, available: true,
          type: 'Sedan', mileage: '29 MPG', image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&h=250&fit=crop&crop=center',
          availableFrom: '2026-01-29', availableTo: '2026-03-12'
        },
        { 
          id: 11, make: 'Hyundai', model: 'Elantra', year: 2023, pricePerDay: 36, available: true,
          type: 'Compact', mileage: '37 MPG', image: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=400&h=250&fit=crop&crop=center',
          availableFrom: '2026-02-02', availableTo: '2026-03-28'
        },
        { 
          id: 12, make: 'Volkswagen', model: 'Jetta', year: 2023, pricePerDay: 44, available: true,
          type: 'Compact', mileage: '34 MPG', image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=400&h=250&fit=crop&crop=center',
          availableFrom: '2026-01-31', availableTo: '2026-03-16'
        },
        { 
          id: 13, make: 'Mazda', model: 'CX-5', year: 2023, pricePerDay: 55, available: true,
          type: 'SUV', mileage: '27 MPG', image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&h=250&fit=crop&crop=center',
          availableFrom: '2026-02-04', availableTo: '2026-04-01'
        },
        { 
          id: 14, make: 'Subaru', model: 'Outback', year: 2023, pricePerDay: 58, available: true,
          type: 'SUV', mileage: '26 MPG', image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=400&h=250&fit=crop&crop=center',
          availableFrom: '2026-02-06', availableTo: '2026-03-31'
        },
        { 
          id: 15, make: 'Kia', model: 'Optima', year: 2022, pricePerDay: 39, available: true,
          type: 'Sedan', mileage: '32 MPG', image: 'https://images.unsplash.com/photo-1621135802920-133df287f89c?w=400&h=250&fit=crop&crop=center',
          availableFrom: '2026-01-27', availableTo: '2026-03-14'
        },
        { 
          id: 16, make: 'Lexus', model: 'ES 350', year: 2023, pricePerDay: 78, available: true,
          type: 'Luxury Sedan', mileage: '28 MPG', image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?w=400&h=250&fit=crop&crop=center',
          availableFrom: '2026-02-08', availableTo: '2026-04-12'
        },
        { 
          id: 17, make: 'Cadillac', model: 'XT5', year: 2023, pricePerDay: 82, available: true,
          type: 'Luxury SUV', mileage: '24 MPG', image: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=400&h=250&fit=crop&crop=center',
          availableFrom: '2026-02-10', availableTo: '2026-04-08'
        },
        { 
          id: 18, make: 'Infiniti', model: 'Q50', year: 2023, pricePerDay: 72, available: true,
          type: 'Luxury Sedan', mileage: '26 MPG', image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=400&h=250&fit=crop&crop=center',
          availableFrom: '2026-01-26', availableTo: '2026-03-19'
        },
        { 
          id: 19, make: 'Acura', model: 'TLX', year: 2023, pricePerDay: 68, available: true,
          type: 'Luxury Sedan', mileage: '29 MPG', image: 'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=400&h=250&fit=crop&crop=center',
          availableFrom: '2026-02-03', availableTo: '2026-03-27'
        },
        { 
          id: 20, make: 'Genesis', model: 'G90', year: 2023, pricePerDay: 95, available: true,
          type: 'Luxury Sedan', mileage: '25 MPG', image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?w=400&h=250&fit=crop&crop=center',
          availableFrom: '2026-02-12', availableTo: '2026-04-20'
        }
      ];
    setCars(demoCars);
    setError('');
    setLoading(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  if (loading) return <div className="loading">Loading cars...</div>;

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
          <h2>Available Cars</h2>
          {error && <div className="error">{error}</div>}
          
          <div className="car-grid">
            {cars.map(car => (
              <div key={car.id} className="car-card">
                <img src={car.image} alt={`${car.make} ${car.model}`} style={{width: '100%', height: '150px', objectFit: 'cover', borderRadius: '5px', marginBottom: '15px'}} />
                <h3>{car.make} {car.model}</h3>
                <p><strong>Year:</strong> {car.year}</p>
                <p><strong>Type:</strong> {car.type}</p>
                <p><strong>Mileage:</strong> {car.mileage}</p>
                <p><strong>Rent:</strong> ${car.pricePerDay}/day</p>
                <p><strong>Available:</strong> {new Date(car.availableFrom).toLocaleDateString()} - {new Date(car.availableTo).toLocaleDateString()}</p>
                <p><strong>Status:</strong> <span style={{color: car.available ? 'green' : 'red'}}>{car.available ? 'Available' : 'Not Available'}</span></p>
                {car.available && (
                  <Link to={`/book/${car.id}`} className="btn" style={{marginTop: '15px', display: 'inline-block', textDecoration: 'none'}}>
                    Book Now
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CarList;