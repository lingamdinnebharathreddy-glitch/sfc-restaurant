import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiMenu, FiX, FiUser, FiShoppingCart } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { cartTotalItems } = useCart();

  const userInfoStr = localStorage.getItem('userInfo');
  let userInfo = null;
  try {
    if (userInfoStr && userInfoStr !== 'undefined') {
      userInfo = JSON.parse(userInfoStr);
    }
  } catch (e) {
    console.error('Invalid userInfo in localStorage');
  }

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleLogout = () => {
    localStorage.removeItem('userInfo');
    localStorage.removeItem('token');
    // Force a reload or navigate to root
    window.location.href = '/login';
  };

  const navLinks = [
    { name: 'Home', path: '/home', showFor: 'all' },
    { name: 'Menu', path: '/menu', showFor: 'customer' },
    { name: 'About Us', path: '/about', showFor: 'all' },
    { name: 'Contact', path: '/contact', showFor: 'all' }
  ];

  return (
    <nav className="navbar">
      <div className="navbar-container container">
        <Link to="/" className="navbar-logo">
          <img src="/logo.png" alt="SFC Family Restaurant Logo" className="logo-img" />
        </Link>

        <div className="menu-icon" onClick={toggleMenu}>
          {isOpen ? <FiX /> : <FiMenu />}
        </div>

        <ul className={isOpen ? 'nav-menu active' : 'nav-menu'}>
          {(!userInfo || userInfo.role === 'customer') && navLinks.map((link, index) => {
            if (link.showFor === 'customer' && !userInfo) return null;
            return (
              <li className="nav-item" key={index}>
                <Link 
                  to={link.path} 
                  className={location.pathname === link.path ? 'nav-links active' : 'nav-links'}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              </li>
            );
          })}
          
          {userInfo && userInfo.role === 'admin' && (
            <li className="nav-item">
              <Link to="/admin/dashboard" className="nav-links" onClick={() => setIsOpen(false)}>Admin Dashboard</Link>
            </li>
          )}

          {(!userInfo || userInfo.role === 'customer') && (
            <li className="nav-item">
              <Link to="/cart" className="nav-links cart-btn" onClick={() => setIsOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <FiShoppingCart /> 
                {cartTotalItems > 0 && <span style={{ background: 'var(--primary)', color: 'white', borderRadius: '50%', padding: '2px 6px', fontSize: '12px' }}>{cartTotalItems}</span>}
              </Link>
            </li>
          )}

          {!userInfo ? (
            <li className="nav-item">
              <Link to="/login" className="nav-links login-btn" onClick={() => setIsOpen(false)}>
                <FiUser /> Login
              </Link>
            </li>
          ) : (
            <>
              {userInfo.role === 'customer' && (
                <li className="nav-item">
                  <Link to="/profile" className="nav-links" onClick={() => setIsOpen(false)}><FiUser /> Profile</Link>
                </li>
              )}
              <li className="nav-item">
                <button className="nav-links login-btn" onClick={handleLogout} style={{ background: 'none', border: '1px solid var(--primary)', cursor: 'pointer' }}>
                  Logout
                </button>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
