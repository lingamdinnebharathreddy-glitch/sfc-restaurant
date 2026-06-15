import React, { useState } from 'react';
import axios from 'axios';

const Reservation = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    time: '',
    guests: 2
  });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Submitting...');
    try {
      await axios.post('/api/reservations', formData);
      setStatus('Reservation successful! We will contact you shortly to confirm.');
      setFormData({ name: '', phone: '', date: '', time: '', guests: 2 });
    } catch (error) {
      console.error(error);
      setStatus('Failed to submit reservation. Please try again or contact us directly.');
    }
  };

  return (
    <div className="reservation-page section fade-in">
      <div className="container">
        <h1 className="section-title text-center">Book a Table</h1>
        <div className="title-underline mx-auto"></div>

        <div style={{
          maxWidth: '600px',
          margin: '0 auto',
          background: 'var(--light-gray)',
          padding: '40px',
          borderRadius: '8px',
          boxShadow: 'var(--shadow-md)'
        }}>
          {status && <div style={{ 
            padding: '15px', 
            marginBottom: '20px', 
            backgroundColor: status.includes('successful') ? '#d4edda' : '#f8d7da',
            color: status.includes('successful') ? '#155724' : '#721c24',
            borderRadius: '4px'
          }}>{status}</div>}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Name</label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} required style={inputStyle} />
            </div>
            
            <div>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Phone Number</label>
              <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required style={inputStyle} />
            </div>
            
            <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
              <div style={{ flex: '1 1 200px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Date</label>
                <input type="date" name="date" value={formData.date} onChange={handleChange} required style={inputStyle} />
              </div>
              
              <div style={{ flex: '1 1 150px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Time</label>
                <input type="time" name="time" value={formData.time} onChange={handleChange} required style={inputStyle} />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Number of Guests</label>
              <input type="number" name="guests" min="1" max="20" value={formData.guests} onChange={handleChange} required style={inputStyle} />
            </div>

            <button type="submit" className="btn btn-primary" style={{ marginTop: '10px' }}>Submit Reservation</button>
          </form>
        </div>
      </div>
    </div>
  );
};

const inputStyle = {
  width: '100%',
  padding: '12px',
  border: '1px solid #ccc',
  borderRadius: '4px',
  fontSize: '1rem',
  fontFamily: 'inherit'
};

export default Reservation;
