import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const DeliveryDashboard = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');

    if (!token || !userData) {
      navigate('/login');
      return;
    }

    const user = JSON.parse(userData);
    if (user.role !== 'delivery_partner') {
      navigate('/profile');
      return;
    }

    fetchOrders(token);
  }, [navigate]);

  const fetchOrders = async (token) => {
    try {
      const { data } = await axios.get('/api/delivery/orders', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setOrders(data);
    } catch (err) {
      console.error('Error fetching delivery orders', err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (orderId, newStatus) => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(`/api/delivery/orders/${orderId}/status`, 
        { status: newStatus }, 
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchOrders(token);
    } catch (err) {
      alert('Error updating order status');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="section container fade-in" style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <img src="/logo.png" alt="SFC Logo" style={{ height: '50px', objectFit: 'contain' }} />
          <h2 style={{ color: 'var(--primary)', margin: 0 }}>Delivery Partner Portal</h2>
        </div>
        <button onClick={handleLogout} className="btn btn-outline" style={{ color: '#dc3545', borderColor: '#dc3545' }}>Logout</button>
      </div>

      {loading ? (
        <p>Loading assigned orders...</p>
      ) : orders.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '40px', background: '#f8f9fa', borderRadius: '8px' }}>
          <h3>No orders available.</h3>
          <p>Waiting for new orders to be assigned...</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {orders.map(order => (
            <div key={order._id} style={{ background: '#fff', padding: '20px', borderRadius: '8px', border: '1px solid #ddd', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #eee', paddingBottom: '10px', marginBottom: '15px' }}>
                <div>
                  <strong>Order ID: {order._id}</strong>
                  <p style={{ margin: '5px 0', color: '#666' }}>{new Date(order.createdAt).toLocaleString()}</p>
                </div>
                <div>
                  <span style={{ background: order.status === 'Delivered' ? '#28a745' : '#ffc107', padding: '5px 10px', borderRadius: '20px', fontSize: '0.9rem', fontWeight: 'bold' }}>
                    {order.status}
                  </span>
                </div>
              </div>

              <div style={{ marginBottom: '15px' }}>
                <h4>Delivery Details</h4>
                <p style={{ margin: '5px 0' }}><strong>Customer:</strong> {order.user?.name}</p>
                <p style={{ margin: '5px 0' }}><strong>Phone:</strong> {order.phone}</p>
                <p style={{ margin: '5px 0' }}><strong>Address:</strong> {order.shippingAddress.address}</p>
                {order.notes && <p style={{ margin: '5px 0', color: '#dc3545' }}><strong>Notes:</strong> {order.notes}</p>}
                <p style={{ margin: '5px 0' }}><strong>Payment:</strong> {order.paymentMethod} ({order.paymentStatus})</p>
                <p style={{ margin: '5px 0' }}><strong>Amount to Collect:</strong> ₹{order.paymentMethod === 'Cash On Delivery' ? order.totalPrice : 0}</p>
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                {order.status === 'Assigned To Delivery Partner' && (
                  <button onClick={() => handleUpdateStatus(order._id, 'Out For Delivery')} className="btn btn-primary" style={{ flex: 1 }}>
                    Accept & Start Delivery
                  </button>
                )}
                {order.status === 'Out For Delivery' && (
                  <button onClick={() => handleUpdateStatus(order._id, 'Delivered')} className="btn btn-primary" style={{ background: '#28a745', borderColor: '#28a745', flex: 1 }}>
                    Mark As Delivered
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DeliveryDashboard;
