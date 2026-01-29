import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Register() {
  const [formData, setFormData] = useState({
    email: '', password: '', firstName: '', lastName: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Demo registration - accept any valid form data
    if (formData.email && formData.password && formData.firstName && formData.lastName) {
      // Store registered user data
      const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
      const newUser = {
        email: formData.email,
        firstName: formData.firstName,
        lastName: formData.lastName,
        joinDate: new Date().toISOString().split('T')[0]
      };
      registeredUsers.push(newUser);
      localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
      
      localStorage.setItem('token', 'demo-token-' + Date.now());
      localStorage.setItem('userRole', 'USER');
      localStorage.setItem('currentUserEmail', formData.email);
      navigate('/dashboard');
    } else {
      setError('Please fill in all fields');
    }
    setLoading(false);
  };

  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2>Register</h2>
        {error && <div className="error">{error}</div>}
        
        <div className="form-group">
          <label>First Name:</label>
          <input
            type="text"
            value={formData.firstName}
            onChange={(e) => setFormData({...formData, firstName: e.target.value})}
            required
          />
        </div>

        <div className="form-group">
          <label>Last Name:</label>
          <input
            type="text"
            value={formData.lastName}
            onChange={(e) => setFormData({...formData, lastName: e.target.value})}
            required
          />
        </div>

        <div className="form-group">
          <label>Email:</label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            required
          />
        </div>

        <div className="form-group">
          <label>Password:</label>
          <input
            type="password"
            value={formData.password}
            onChange={(e) => setFormData({...formData, password: e.target.value})}
            required
          />
        </div>

        <button type="submit" className="btn" disabled={loading}>
          {loading ? 'Registering...' : 'Register'}
        </button>

        <p style={{textAlign: 'center', marginTop: '20px'}}>
          Already have an account? <Link to="/login">Login</Link>
          <br/>
          <Link to="/admin-login" style={{color: '#d32f2f', fontWeight: 'bold'}}>Admin Login</Link>
        </p>
      </form>
    </div>
  );
}

export default Register;