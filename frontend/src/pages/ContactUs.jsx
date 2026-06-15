import React from 'react';
import { FiMapPin, FiPhone, FiMail, FiClock } from 'react-icons/fi';
import WhatsAppButton from '../components/WhatsAppButton';

const ContactUs = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Message sent successfully! We will get back to you soon.');
  };

  return (
    <div className="section container fade-in">
      <h1 className="section-title text-center">Contact Us</h1>
      <div className="title-underline mx-auto"></div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px', marginTop: '40px' }}>
        
        {/* Contact Info */}
        <div style={{ background: '#f8f9fa', padding: '30px', borderRadius: '8px' }}>
          <h2 style={{ marginBottom: '20px' }}>Get in Touch</h2>
          <p style={{ marginBottom: '30px', color: '#555' }}>Have a question or want to order over the phone? Reach out to us using any of the methods below.</p>

          <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '20px' }}>
            <FiMapPin size={24} color="var(--primary)" />
            <div>
              <h4 style={{ margin: 0 }}>Location</h4>
              <p style={{ margin: 0, color: '#666' }}>123 Food Street, City Center</p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '15px', marginBottom: '20px' }}>
            <FiPhone size={24} color="var(--primary)" />
            <div>
              <h4 style={{ margin: 0 }}>Phone</h4>
              <p style={{ margin: 0, color: '#666' }}>+91 8919636127</p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '15px', marginBottom: '20px' }}>
            <FiMail size={24} color="var(--primary)" />
            <div>
              <h4 style={{ margin: 0 }}>Email</h4>
              <p style={{ margin: 0, color: '#666' }}>sfckadapa@gmail.com</p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <FiClock size={24} color="var(--primary)" />
            <div>
              <h4 style={{ margin: 0 }}>Hours</h4>
              <p style={{ margin: 0, color: '#666' }}>Mon-Sun: 10:00 AM - 10:00 PM</p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div style={{ padding: '30px', borderRadius: '8px', border: '1px solid #ddd' }}>
          <h2 style={{ marginBottom: '20px' }}>Send a Message</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group" style={{ marginBottom: '15px' }}>
              <label>Name</label>
              <input type="text" style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }} required />
            </div>
            <div className="form-group" style={{ marginBottom: '15px' }}>
              <label>Email</label>
              <input type="email" style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }} required />
            </div>
            <div className="form-group" style={{ marginBottom: '20px' }}>
              <label>Message</label>
              <textarea style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc', minHeight: '100px' }} required></textarea>
            </div>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <button type="submit" className="btn btn-primary" style={{ flex: '1' }}>Send Message</button>
              <WhatsAppButton styleClass="btn btn-outline" style={{ flex: '1' }} />
            </div>
          </form>
        </div>

      </div>
    </div>
  );
};

export default ContactUs;
