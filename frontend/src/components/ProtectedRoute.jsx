import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';

const ProtectedRoute = ({ children, roleRequired }) => {
  const userInfoStr = localStorage.getItem('userInfo');
  const location = useLocation();

  if (!userInfoStr || userInfoStr === 'undefined') {
    // Not logged in, redirect to login page with the return url
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  let userInfo = null;
  try {
    userInfo = JSON.parse(userInfoStr);
  } catch (e) {
    localStorage.removeItem('userInfo');
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Check if route is restricted by role
  if (roleRequired) {
    if (roleRequired === 'admin' && userInfo.role !== 'admin') {
      // role not authorised so redirect to customer page
      return <Navigate to="/menu" />;
    }
    
    if (roleRequired === 'customer' && userInfo.role === 'admin') {
      // admin shouldn't access customer pages
      return <Navigate to="/admin/dashboard" />;
    }
  }

  // authorized so return child components
  return children;
};

export default ProtectedRoute;
