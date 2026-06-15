import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import io from 'socket.io-client';

const socket = io('');

const CustomerProfile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // Review Modal State
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [selectedMenuItem, setSelectedMenuItem] = useState(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  useEffect(() => {
    const userInfo = JSON.parse(localStorage.getItem('userInfo'));
    const isDemo = window.location.search.includes('demo');
    if (!userInfo && !isDemo) {
      navigate('/login');
    } else if (userInfo) {
      setUser(userInfo);
    } else {
      setUser({ name: 'Demo Customer', email: 'demo@customer.com', phone: '1234567890' });
    }
  }, [navigate]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    
    if (!token) return;

    const fetchOrders = async () => {
      try {
        const { data } = await axios.get('/api/orders/myorders', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setOrders(data);
      } catch (err) {
        console.error('Error fetching orders:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();

    // Socket.io for live order tracking
    const socket = io('');
    socket.on('orderStatusUpdated', (data) => {
      setOrders(prevOrders => prevOrders.map(o => 
        o._id === data.orderId ? { ...o, status: data.status } : o
      ));
    });

    return () => socket.disconnect();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Order Received': return '#007bff';
      case 'Preparing': return '#17a2b8';
      case 'Assigned To Delivery Partner': return '#17a2b8';
      case 'Out For Delivery': return '#fd7e14';
      case 'Delivered': return '#28a745';
      case 'Cancelled':
      case 'Rejected': return '#dc3545';
      default: return '#6c757d';
    }
  };

  const openReviewModal = (item) => {
    if (!item.menuItem) {
      alert("This item cannot be reviewed.");
      return;
    }
    setSelectedMenuItem(item);
    setShowReviewModal(true);
  };

  const submitReview = async () => {
    try {
      const token = localStorage.getItem('token');
      await axios.post('/api/reviews', {
        menuItemId: selectedMenuItem.menuItem,
        rating,
        comment
      }, { headers: { Authorization: `Bearer ${token}` } });
      
      alert('Review submitted successfully!');
      setShowReviewModal(false);
      setComment('');
    } catch (err) {
      alert(err.response?.data?.message || 'Error submitting review');
    }
  };

  if (!user) return null;

  return (
    <div className="section container fade-in" style={{ position: 'relative' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h2>Welcome, {user.name}</h2>
        <button onClick={handleLogout} className="btn btn-outline" style={{ color: '#dc3545', borderColor: '#dc3545' }}>Logout</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '30px' }}>
        
        {/* Profile & Loyalty Info */}
        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, background: '#f8f9fa', padding: '20px', borderRadius: '8px', border: '1px solid #ddd' }}>
            <h3>Profile Details</h3>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Phone:</strong> {user.phone}</p>
          </div>
          <div style={{ flex: 1, background: 'var(--primary)', color: 'white', padding: '20px', borderRadius: '8px', textAlign: 'center' }}>
            <h3>Loyalty Points</h3>
            <p style={{ fontSize: '3rem', fontWeight: 'bold', margin: '10px 0' }}>{user.loyaltyPoints || 0}</p>
            <p style={{ fontSize: '0.9rem' }}>Earn points on every order!</p>
          </div>
        </div>

        {/* Order History */}
        <div>
          <h3>My Orders & Live Status Tracking</h3>
          <div className="title-underline"></div>
          
          {loading ? (
            <p>Loading orders...</p>
          ) : orders.length === 0 ? (
            <p style={{ marginTop: '15px' }}>You have not placed any orders yet.</p>
          ) : (
            <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
              {orders.map(order => (
                <div key={order._id} style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '20px', position: 'relative' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', marginBottom: '10px' }}>
                    <strong>Order ID: {order._id}</strong>
                    <span style={{ 
                      background: getStatusColor(order.status), color: 'white', 
                      padding: '4px 10px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 'bold'
                    }}>
                      {order.status === 'Assigned To Delivery Partner' ? 'Preparing' : order.status}
                    </span>
                  </div>
                  
                  <p style={{ color: '#666', fontSize: '0.9rem', marginBottom: '15px' }}>Placed on: {new Date(order.createdAt).toLocaleString()}</p>
                  
                  {/* Progress Tracker UI */}
                  {order.status !== 'Rejected' && order.status !== 'Cancelled' && (
                    <div style={{ display: 'flex', justifyContent: 'space-between', margin: '20px 0', padding: '10px 0', borderTop: '1px solid #eee', borderBottom: '1px solid #eee' }}>
                      <span style={{ color: ['Order Received', 'Preparing', 'Assigned To Delivery Partner', 'Out For Delivery', 'Delivered'].includes(order.status) ? 'var(--primary)' : '#ccc' }}>● Received</span>
                      <span style={{ color: ['Preparing', 'Assigned To Delivery Partner', 'Out For Delivery', 'Delivered'].includes(order.status) ? 'var(--primary)' : '#ccc' }}>● Preparing</span>
                      <span style={{ color: ['Out For Delivery', 'Delivered'].includes(order.status) ? 'var(--primary)' : '#ccc' }}>● Out For Delivery</span>
                      <span style={{ color: order.status === 'Delivered' ? '#28a745' : '#ccc' }}>● Delivered</span>
                    </div>
                  )}

                  <div style={{ background: '#f8f9fa', padding: '10px', borderRadius: '4px', marginBottom: '15px' }}>
                    <ul style={{ margin: 0, paddingLeft: '20px', listStyle: 'none' }}>
                      {order.orderItems.map((item, idx) => (
                        <li key={idx} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                          <span>{item.qty}x {item.name} - ₹{item.price * item.qty}/-</span>
                          {order.status === 'Delivered' && (
                            <button onClick={() => openReviewModal(item)} style={{ background: 'none', border: 'none', color: '#007bff', cursor: 'pointer', textDecoration: 'underline' }}>
                              Rate & Review
                            </button>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap' }}>
                    <div>
                      <p style={{ margin: 0, fontSize: '0.9rem' }}><strong>Delivery Address:</strong> {order.shippingAddress.address}</p>
                      <p style={{ margin: 0, fontSize: '0.9rem' }}><strong>Payment:</strong> {order.paymentMethod} ({order.paymentStatus})</p>
                    </div>
                    <h4 style={{ margin: 0 }}>Total: ₹{order.totalPrice}/-</h4>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Review Modal */}
      {showReviewModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div style={{ background: 'white', padding: '30px', borderRadius: '8px', width: '90%', maxWidth: '400px' }}>
            <h3>Review {selectedMenuItem?.name}</h3>
            <div style={{ marginBottom: '15px' }}>
              <label>Rating (1-5)</label>
              <select value={rating} onChange={e => setRating(e.target.value)} style={{ width: '100%', padding: '10px' }}>
                <option value="5">5 Stars</option>
                <option value="4">4 Stars</option>
                <option value="3">3 Stars</option>
                <option value="2">2 Stars</option>
                <option value="1">1 Star</option>
              </select>
            </div>
            <div style={{ marginBottom: '15px' }}>
              <label>Comment</label>
              <textarea value={comment} onChange={e => setComment(e.target.value)} style={{ width: '100%', padding: '10px', minHeight: '80px' }}></textarea>
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button onClick={submitReview} className="btn btn-primary" style={{ flex: 1 }}>Submit Review</button>
              <button onClick={() => setShowReviewModal(false)} className="btn btn-outline" style={{ flex: 1 }}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerProfile;
