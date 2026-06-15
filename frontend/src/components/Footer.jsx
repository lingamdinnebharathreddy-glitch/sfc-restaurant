import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer bg-black">
      <div className="container footer-container">
        <div className="footer-section">
          <img src="/logo.png" alt="SFC Family Restaurant Logo" className="footer-logo-img" />
          <p className="footer-tagline">Where Taste Meets Tradition</p>
          <p className="footer-desc">Experience the best family dining with our wide variety of dishes prepared with love and tradition.</p>
        </div>
        
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/menu">Our Menu</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/reservation">Book a Table</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Contact Us</h3>
          <p>Email: sfckadapa@gmail.com</p>
          <p>Phone: +91 8919636127</p>
        </div>
        
        <div className="footer-section">
          <h3>Opening Hours</h3>
          <p>Mon - Sun</p>
          <p className="text-primary">10:00 AM - 10:00 PM</p>
          <Link to="/admin-login" className="admin-link">Admin Portal</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} SFC Family Restaurant. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
