import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import CarList from './components/CarList';
import BookingForm from './components/BookingForm';
import BookingHistory from './components/BookingHistory';
import Payment from './components/Payment';
import AdminDashboard from './components/AdminDashboard';
import AdminLogin from './components/AdminLogin';
import './App.css';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));

  useEffect(() => {
    const handleStorageChange = () => {
      setToken(localStorage.getItem('token'));
    };
    
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <div className="App">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={token ? <Dashboard /> : <Navigate to="/login" />} />
          <Route path="/cars" element={token ? <CarList /> : <Navigate to="/login" />} />
          <Route path="/book/:carId" element={token ? <BookingForm /> : <Navigate to="/login" />} />
          <Route path="/payment/:bookingId" element={token ? <Payment /> : <Navigate to="/login" />} />
          <Route path="/bookings" element={token ? <BookingHistory /> : <Navigate to="/login" />} />
          <Route path="/admin" element={token ? <AdminDashboard /> : <Navigate to="/login" />} />
          <Route path="/" element={<Navigate to={token ? "/dashboard" : "/login"} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;