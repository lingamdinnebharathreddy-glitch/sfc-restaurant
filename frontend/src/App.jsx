import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import Menu from './pages/Menu';
import ContactUs from './pages/ContactUs';
import Reservation from './pages/Reservation';
import CustomerLogin from './pages/CustomerLogin';
import AdminLogin from './pages/AdminLogin';
import CustomerProfile from './pages/CustomerProfile';
import AdminDashboard from './pages/AdminDashboard';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import DeliveryDashboard from './pages/DeliveryDashboard';
import Review from './pages/Review';
import './index.css';

function App() {
  return (
    <CartProvider>
      <Router>
        <div className="app-container">
          <Navbar />
          <main className="main-content">
            <Routes>
              {/* Public Routes */}
              <Route path="/home" element={<Home />} />
              <Route path="/about" element={<AboutUs />} />
              <Route path="/contact" element={<ContactUs />} />
              <Route path="/login" element={<CustomerLogin />} />
              <Route path="/" element={<CustomerLogin />} /> {/* Appears first */}
              <Route path="/admin-login" element={<AdminLogin />} />

              {/* Protected Customer Routes */}
              <Route path="/menu" element={<ProtectedRoute roleRequired="customer"><Menu /></ProtectedRoute>} />
              <Route path="/reservation" element={<ProtectedRoute roleRequired="customer"><Reservation /></ProtectedRoute>} />
              <Route path="/profile" element={<ProtectedRoute roleRequired="customer"><CustomerProfile /></ProtectedRoute>} />
              <Route path="/cart" element={<ProtectedRoute roleRequired="customer"><Cart /></ProtectedRoute>} />
              <Route path="/checkout" element={<ProtectedRoute roleRequired="customer"><Checkout /></ProtectedRoute>} />
              <Route path="/review" element={<ProtectedRoute roleRequired="customer"><Review /></ProtectedRoute>} />
              <Route path="/review/:id" element={<ProtectedRoute roleRequired="customer"><Review /></ProtectedRoute>} />

              {/* Protected Admin Routes */}
              <Route path="/admin/dashboard" element={<ProtectedRoute roleRequired="admin"><AdminDashboard /></ProtectedRoute>} />
              <Route path="/delivery-dashboard" element={<ProtectedRoute><DeliveryDashboard /></ProtectedRoute>} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;
