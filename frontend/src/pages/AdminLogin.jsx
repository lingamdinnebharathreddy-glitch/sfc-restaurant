import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const AdminLogin = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      // For Admin, it's actually using the normal login endpoint, but let's check what it uses.
      // Wait, is there an /api/auth/admin/login endpoint? Let's check server.js or authRoutes.js...
      // Actually, standard login returns role: 'admin' if it's admin. Let's just use what was there but set 'userInfo' and 'token'.
      const { data } = await axios.post('/api/auth/login', formData);
      if (data.role !== 'admin') {
         setError('Not authorized as an admin');
         return;
      }
      localStorage.setItem('userInfo', JSON.stringify(data));
      localStorage.setItem('token', data.token);
      window.location.href = '/admin/dashboard'; // Force reload to update Navbar
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid admin credentials');
    }
  };

  return (
    <div className="admin-login-page section fade-in" style={{ backgroundColor: '#111', minHeight: 'calc(100vh - 80px)', color: 'white' }}>
      <div className="container">
        <div style={{
          maxWidth: '450px',
          margin: '0 auto',
          background: '#222',
          padding: '40px',
          borderRadius: '8px',
          border: '1px solid #444',
          boxShadow: 'var(--shadow-lg)'
        }}>
          <div className="text-center" style={{ marginBottom: '20px' }}>
            <img src="/logo.png" alt="SFC Logo" style={{ height: '80px', marginBottom: '15px', objectFit: 'contain' }} />
            <h2 className="text-primary">Admin Portal Access</h2>
          </div>
          
          {error && <div style={{ padding: '10px', background: 'rgba(220, 20, 60, 0.2)', color: '#ff6b6b', marginBottom: '15px', borderRadius: '4px', border: '1px solid #ff6b6b' }}>{error}</div>}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '5px' }}>Admin Email</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} required style={inputStyle} />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '5px' }}>Password</label>
              <input type="password" name="password" value={formData.password} onChange={handleChange} required style={inputStyle} />
            </div>
            
            <button type="submit" className="btn btn-primary" style={{ marginTop: '10px', width: '100%' }}>
              Secure Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

const inputStyle = {
  width: '100%',
  padding: '10px',
  border: '1px solid #555',
  backgroundColor: '#333',
  color: 'white',
  borderRadius: '4px',
  fontSize: '1rem'
};

export default AdminLogin;
