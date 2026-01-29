import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Login() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Demo login with admin check
    if (formData.email && formData.password) {
      localStorage.setItem('token', 'demo-token-' + Date.now());
      localStorage.setItem('userRole', 'USER');
      localStorage.setItem('currentUserEmail', formData.email);
      navigate('/dashboard');
    } else {
      setError('Please enter email and password');
    }
    setLoading(false);
  };

  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2>Login</h2>
        {error && <div className="error">{error}</div>}
        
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
          {loading ? 'Logging in...' : 'Login'}
        </button>

        <p style={{textAlign: 'center', marginTop: '20px'}}>
          Don't have an account? <Link to="/register">Register</Link>
          <br/>
          <Link to="/admin-login" style={{color: '#d32f2f', fontWeight: 'bold'}}>Admin Login</Link>
        </p>
      </form>
    </div>
  );
}

export default Login;