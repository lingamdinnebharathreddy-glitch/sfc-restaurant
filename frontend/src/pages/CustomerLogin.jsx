import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';

const CustomerLogin = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
    
    try {
      const { data } = await axios.post(`${endpoint}`, formData);
      localStorage.setItem('userInfo', JSON.stringify(data));
      localStorage.setItem('token', data.token); // Also store token directly for easy access
      const from = location.state?.from?.pathname || '/menu';
      navigate(from);
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    }
  };

  return (
    <div className="login-page section fade-in">
      <div className="container">
        <div style={{
          maxWidth: '450px',
          margin: '0 auto',
          background: 'var(--light-gray)',
          padding: '40px',
          borderRadius: '8px',
          boxShadow: 'var(--shadow-md)'
        }}>
          <div className="text-center" style={{ marginBottom: '20px' }}>
            <img src="/logo.png" alt="SFC Logo" style={{ height: '80px', marginBottom: '15px', objectFit: 'contain' }} />
            <h2>{isLogin ? 'Customer Login' : 'Register'}</h2>
          </div>
          
          {error && <div style={{ padding: '10px', background: '#f8d7da', color: '#721c24', marginBottom: '15px', borderRadius: '4px' }}>{error}</div>}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            {!isLogin && (
              <>
                <div>
                  <label style={{ display: 'block', marginBottom: '5px' }}>Name</label>
                  <input type="text" name="name" value={formData.name} onChange={handleChange} required style={inputStyle} />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '5px' }}>Phone Number</label>
                  <input type="text" name="phone" value={formData.phone} onChange={handleChange} required style={inputStyle} />
                </div>
              </>
            )}
            <div>
              <label style={{ display: 'block', marginBottom: '5px' }}>Email</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} required style={inputStyle} />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '5px' }}>Password</label>
              <input type="password" name="password" value={formData.password} onChange={handleChange} required style={inputStyle} />
            </div>
            
            <button type="submit" className="btn btn-primary" style={{ marginTop: '10px' }}>
              {isLogin ? 'Login' : 'Register'}
            </button>
          </form>

          <div className="text-center" style={{ marginTop: '20px' }}>
            <button onClick={() => setIsLogin(!isLogin)} style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', textDecoration: 'underline' }}>
              {isLogin ? 'Need an account? Register' : 'Already have an account? Login'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const inputStyle = {
  width: '100%',
  padding: '10px',
  border: '1px solid #ccc',
  borderRadius: '4px',
  fontSize: '1rem'
};

export default CustomerLogin;
