import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function AdminLogin() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Admin login validation
    if (formData.email === 'admin@carrental.com' && formData.password === 'admin123') {
      localStorage.setItem('token', 'admin-token-' + Date.now());
      localStorage.setItem('userRole', 'ADMIN');
      navigate('/admin');
    } else {
      setError('Invalid admin credentials');
    }
    setLoading(false);
  };

  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2>Admin Login</h2>
        <p style={{textAlign: 'center', color: '#666', marginBottom: '20px'}}>
          Administrator Access Only
        </p>
        
        {error && <div className="error">{error}</div>}
        
        <div className="form-group">
          <label>Admin Email:</label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            placeholder="admin@carrental.com"
            required
          />
        </div>

        <div className="form-group">
          <label>Admin Password:</label>
          <input
            type="password"
            value={formData.password}
            onChange={(e) => setFormData({...formData, password: e.target.value})}
            placeholder="Enter admin password"
            required
          />
        </div>

        <button type="submit" className="btn" disabled={loading} style={{backgroundColor: '#d32f2f'}}>
          {loading ? 'Logging in...' : 'Admin Login'}
        </button>

        <div style={{textAlign: 'center', marginTop: '20px', padding: '15px', backgroundColor: '#f5f5f5', borderRadius: '5px'}}>
          <p style={{margin: '0 0 10px 0', fontSize: '14px', color: '#666'}}>Demo Admin Credentials:</p>
          <p style={{margin: '0', fontSize: '12px', color: '#888'}}>
            Email: admin@carrental.com<br/>
            Password: admin123
          </p>
        </div>

        <p style={{textAlign: 'center', marginTop: '20px'}}>
          <Link to="/login">← Back to User Login</Link>
        </p>
      </form>
    </div>
  );
}

export default AdminLogin;