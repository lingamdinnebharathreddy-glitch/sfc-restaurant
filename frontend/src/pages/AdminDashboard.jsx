import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import io from 'socket.io-client';

const socket = io('');

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('orders'); // 'orders', 'analytics', 'customers', 'inventory', 'marketing'
  
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('All');

  // New Coupon Form State
  const [couponCode, setCouponCode] = useState('');
  const [discountType, setDiscountType] = useState('percentage');
  const [discountValue, setDiscountValue] = useState(10);

  // Notifications State
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);

  useEffect(() => {
    const userInfo = JSON.parse(localStorage.getItem('userInfo'));
    const isDemo = window.location.search.includes('demo');
    if (!userInfo && !isDemo) {
      navigate('/admin-login');
      return;
    }

    const token = localStorage.getItem('token') || (isDemo ? 'demo-token' : null);
    
    fetchData(token);

    // Socket Listener for Real-Time Orders
    socket.on('newOrder', (order) => {
      setOrders((prevOrders) => [order, ...prevOrders]);
      // Optional: Play a notification sound or alert
      // new Audio('/notification.mp3').play().catch(e => {});
    });

    socket.on('orderStatusUpdated', ({ orderId, status }) => {
      setOrders((prevOrders) => prevOrders.map(o => o._id === orderId ? { ...o, status } : o));
    });

    socket.on('newNotification', (notif) => {
      setNotifications((prev) => [notif, ...prev]);
    });

    return () => {
      socket.off('newOrder');
      socket.off('orderStatusUpdated');
      socket.off('newNotification');
    };
  }, [navigate]);

  const fetchData = async (token) => {
    setLoading(true);
    try {
      const [ordersRes, usersRes, analyticsRes, menuRes, couponRes, notifRes] = await Promise.all([
        axios.get('/api/orders', { headers: { Authorization: `Bearer ${token}` } }),
        axios.get('/api/auth/users', { headers: { Authorization: `Bearer ${token}` } }),
        axios.get('/api/orders/analytics', { headers: { Authorization: `Bearer ${token}` } }),
        axios.get('/api/menu'),
        axios.get('/api/marketing/coupons', { headers: { Authorization: `Bearer ${token}` } }),
        axios.get('/api/notifications', { headers: { Authorization: `Bearer ${token}` } })
      ]);
      setOrders(ordersRes.data);
      setUsers(usersRes.data);
      setAnalytics(analyticsRes.data);
      setMenuItems(menuRes.data);
      setCoupons(couponRes.data);
      setNotifications(notifRes.data);
    } catch (err) {
      console.error('Error fetching admin data', err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (orderId, newStatus) => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(`/api/orders/${orderId}/status`, { status: newStatus }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchData(token);
    } catch (err) {
      alert('Error updating status');
    }
  };

  const handleUpdateInventory = async (itemId, field, value) => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(`/api/menu/${itemId}`, { [field]: value }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchData(token);
    } catch (err) {
      alert('Error updating inventory');
    }
  };

  const handleCreateCoupon = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      await axios.post('/api/marketing/coupons', {
        code: couponCode, discountType, discountValue
      }, { headers: { Authorization: `Bearer ${token}` } });
      
      setCouponCode('');
      fetchData(token);
    } catch (err) {
      alert('Error creating coupon');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/admin-login');
  };

  const handleMarkNotificationRead = async (id) => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(`/api/notifications/${id}/read`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setNotifications(prev => prev.map(n => n._id === id ? { ...n, isRead: true } : n));
    } catch (err) {
      console.error('Error marking notification read', err);
    }
  };

  const filteredOrders = statusFilter === 'All' ? orders : orders.filter(o => o.status === statusFilter);

  return (
    <div className="section container fade-in" style={{ maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <img src="/logo.png" alt="SFC Logo" style={{ height: '50px', objectFit: 'contain' }} />
          <h1 style={{ color: 'var(--primary)', margin: 0 }}>Admin Dashboard</h1>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{ position: 'relative' }}>
            <button 
              onClick={() => setShowNotifications(!showNotifications)}
              className="btn btn-outline" 
              style={{ position: 'relative', padding: '8px 12px', border: 'none', background: '#f8f9fa' }}
            >
              🔔
              {notifications.filter(n => !n.isRead).length > 0 && (
                <span style={{
                  position: 'absolute', top: '-5px', right: '-5px',
                  background: 'var(--primary)', color: 'white',
                  borderRadius: '50%', padding: '2px 6px', fontSize: '0.7rem', fontWeight: 'bold'
                }}>
                  {notifications.filter(n => !n.isRead).length}
                </span>
              )}
            </button>
            
            {showNotifications && (
              <div style={{
                position: 'absolute', top: '100%', right: '0',
                background: 'white', width: '300px', maxHeight: '400px', overflowY: 'auto',
                boxShadow: '0 10px 25px rgba(0,0,0,0.1)', borderRadius: '8px', zIndex: 1000, marginTop: '10px'
              }}>
                <div style={{ padding: '15px', borderBottom: '1px solid #eee', fontWeight: 'bold' }}>Notifications</div>
                {notifications.length === 0 ? (
                  <div style={{ padding: '15px', textAlign: 'center', color: '#666' }}>No notifications yet</div>
                ) : (
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                    {notifications.map(n => (
                      <li 
                        key={n._id} 
                        onClick={() => !n.isRead && handleMarkNotificationRead(n._id)}
                        style={{ 
                          padding: '15px', borderBottom: '1px solid #eee', cursor: 'pointer',
                          background: n.isRead ? 'white' : '#f0f8ff'
                        }}
                      >
                        <p style={{ margin: '0 0 5px 0', fontSize: '0.9rem', color: n.isRead ? '#555' : '#111' }}>{n.message}</p>
                        <small style={{ color: '#888' }}>{new Date(n.createdAt).toLocaleString()}</small>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
          <button onClick={handleLogout} className="btn btn-outline" style={{ color: '#dc3545', borderColor: '#dc3545' }}>Logout</button>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '15px', marginBottom: '30px', borderBottom: '1px solid #ddd', paddingBottom: '10px', overflowX: 'auto' }}>
        <button onClick={() => setActiveTab('orders')} className={`btn ${activeTab === 'orders' ? 'btn-primary' : 'btn-outline'}`}>Orders</button>
        <button onClick={() => setActiveTab('analytics')} className={`btn ${activeTab === 'analytics' ? 'btn-primary' : 'btn-outline'}`}>Analytics</button>
        <button onClick={() => setActiveTab('inventory')} className={`btn ${activeTab === 'inventory' ? 'btn-primary' : 'btn-outline'}`}>Inventory</button>
        <button onClick={() => setActiveTab('marketing')} className={`btn ${activeTab === 'marketing' ? 'btn-primary' : 'btn-outline'}`}>Marketing</button>
        <button onClick={() => setActiveTab('customers')} className={`btn ${activeTab === 'customers' ? 'btn-primary' : 'btn-outline'}`}>Customers</button>
      </div>

      {loading ? (
        <p>Loading dashboard data...</p>
      ) : (
        <>
          {/* ORDERS TAB */}
          {activeTab === 'orders' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2>Recent Orders</h2>
                <select 
                  value={statusFilter} 
                  onChange={(e) => setStatusFilter(e.target.value)}
                  style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
                >
                  <option value="All">All Statuses</option>
                  <option value="Order Received">Order Received</option>
                  <option value="Accepted">Accepted</option>
                  <option value="Preparing">Preparing</option>
                  <option value="Out For Delivery">Out For Delivery</option>
                  <option value="Delivered">Delivered</option>
                  <option value="Rejected">Rejected</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>

              {filteredOrders.length === 0 ? <p>No orders found.</p> : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                  {filteredOrders.map(order => (
                    <div key={order._id} style={{ background: '#f8f9fa', padding: '20px', borderRadius: '8px', border: '1px solid #ddd' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', flexWrap: 'wrap' }}>
                        <div>
                          <strong>Order ID: {order._id}</strong>
                          <p style={{ margin: '5px 0', fontSize: '0.9rem' }}>Customer: {order.user?.name || 'Unknown'} | Phone: {order.phone}</p>
                          <p style={{ margin: '5px 0', fontSize: '0.9rem' }}>Address: {order.shippingAddress.address}</p>
                          <p style={{ margin: '5px 0', fontSize: '0.9rem', color: '#666' }}>{new Date(order.createdAt).toLocaleString()}</p>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <h4 style={{ margin: '0 0 10px 0' }}>₹{order.totalPrice}/-</h4>
                          <span style={{ padding: '5px 10px', background: '#e9ecef', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 'bold' }}>
                            Status: {order.status}
                          </span>
                        </div>
                      </div>

                      <div style={{ marginBottom: '15px' }}>
                        <p style={{ margin: '0 0 5px 0', fontWeight: 'bold' }}>Items:</p>
                        <p style={{ margin: 0, fontSize: '0.9rem' }}>
                          {order.orderItems.map(i => `${i.qty}x ${i.name}`).join(', ')}
                        </p>
                      </div>

                      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                        <select 
                          value={order.status}
                          onChange={(e) => handleUpdateStatus(order._id, e.target.value)}
                          style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc', minWidth: '150px' }}
                        >
                          <option value="Order Received">Order Received</option>
                          <option value="Accepted">Accepted</option>
                          <option value="Preparing">Preparing</option>
                          <option value="Assigned To Delivery Partner">Assigned To Delivery Partner</option>
                          <option value="Out For Delivery">Out For Delivery</option>
                          <option value="Delivered">Delivered</option>
                          <option value="Rejected">Rejected</option>
                        </select>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ANALYTICS TAB */}
          {activeTab === 'analytics' && analytics && (
            <div>
              <h2>Dashboard Analytics</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginTop: '20px' }}>
                <div style={{ background: 'var(--primary)', color: 'white', padding: '20px', borderRadius: '8px', textAlign: 'center' }}>
                  <h3>Total Orders</h3>
                  <p style={{ fontSize: '2rem', margin: 0, fontWeight: 'bold' }}>{analytics.totalOrders}</p>
                </div>
                <div style={{ background: '#343a40', color: 'white', padding: '20px', borderRadius: '8px', textAlign: 'center' }}>
                  <h3>Today's Orders</h3>
                  <p style={{ fontSize: '2rem', margin: 0, fontWeight: 'bold' }}>{analytics.todayOrders}</p>
                </div>
                <div style={{ background: '#17a2b8', color: 'white', padding: '20px', borderRadius: '8px', textAlign: 'center' }}>
                  <h3>Weekly Orders</h3>
                  <p style={{ fontSize: '2rem', margin: 0, fontWeight: 'bold' }}>{analytics.weeklyOrders}</p>
                </div>
                <div style={{ background: '#6f42c1', color: 'white', padding: '20px', borderRadius: '8px', textAlign: 'center' }}>
                  <h3>Monthly Orders</h3>
                  <p style={{ fontSize: '2rem', margin: 0, fontWeight: 'bold' }}>{analytics.monthlyOrders}</p>
                </div>
                <div style={{ background: '#28a745', color: 'white', padding: '20px', borderRadius: '8px', textAlign: 'center' }}>
                  <h3>Total Revenue</h3>
                  <p style={{ fontSize: '2rem', margin: 0, fontWeight: 'bold' }}>₹{analytics.revenue}</p>
                </div>
              </div>

              <h3 style={{ marginTop: '40px', marginBottom: '20px' }}>Most Ordered Products</h3>
              {analytics.mostOrderedProducts && analytics.mostOrderedProducts.length > 0 ? (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '15px' }}>
                  {analytics.mostOrderedProducts.map((product, idx) => (
                    <div key={idx} style={{ background: '#f8f9fa', border: '1px solid #ddd', padding: '15px', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontWeight: 'bold' }}>{idx + 1}. {product.name}</span>
                      <span style={{ background: 'var(--primary)', color: 'white', padding: '4px 10px', borderRadius: '20px', fontSize: '0.9rem' }}>{product.count} orders</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p>No product data available yet.</p>
              )}
            </div>
          )}

          {/* INVENTORY TAB */}
          {activeTab === 'inventory' && (
            <div>
              <h2>Inventory & Stock Management</h2>
              <div style={{ overflowX: 'auto', marginTop: '20px' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ background: '#f8f9fa', textAlign: 'left' }}>
                      <th style={{ padding: '12px', borderBottom: '2px solid #ddd' }}>Item Name</th>
                      <th style={{ padding: '12px', borderBottom: '2px solid #ddd' }}>Category</th>
                      <th style={{ padding: '12px', borderBottom: '2px solid #ddd' }}>Stock Qty</th>
                      <th style={{ padding: '12px', borderBottom: '2px solid #ddd' }}>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {menuItems.map(item => (
                      <tr key={item._id} style={{ borderBottom: '1px solid #eee' }}>
                        <td style={{ padding: '12px' }}>{item.name}</td>
                        <td style={{ padding: '12px' }}>{item.category}</td>
                        <td style={{ padding: '12px' }}>
                          <input 
                            type="number" 
                            value={item.countInStock || 0}
                            onChange={(e) => handleUpdateInventory(item._id, 'countInStock', Number(e.target.value))}
                            style={{ width: '80px', padding: '5px', borderRadius: '4px', border: '1px solid #ccc' }}
                          />
                        </td>
                        <td style={{ padding: '12px' }}>
                          {(item.countInStock || 0) <= 0 ? (
                            <span style={{ color: '#dc3545', fontWeight: 'bold' }}>Out Of Stock</span>
                          ) : (item.countInStock || 0) < 10 ? (
                            <span style={{ color: '#ffc107', fontWeight: 'bold' }}>Low Stock</span>
                          ) : (
                            <span style={{ color: '#28a745', fontWeight: 'bold' }}>In Stock</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* MARKETING TAB */}
          {activeTab === 'marketing' && (
            <div>
              <h2>Marketing & Promotions</h2>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', marginTop: '20px' }}>
                <div style={{ background: '#f8f9fa', padding: '20px', borderRadius: '8px', border: '1px solid #ddd' }}>
                  <h3>Create New Coupon</h3>
                  <form onSubmit={handleCreateCoupon}>
                    <div style={{ marginBottom: '10px' }}>
                      <label>Coupon Code (e.g. SUMMER10)</label>
                      <input type="text" required value={couponCode} onChange={e => setCouponCode(e.target.value.toUpperCase())} style={{ width: '100%', padding: '8px' }} />
                    </div>
                    <div style={{ marginBottom: '10px' }}>
                      <label>Discount Type</label>
                      <select value={discountType} onChange={e => setDiscountType(e.target.value)} style={{ width: '100%', padding: '8px' }}>
                        <option value="percentage">Percentage (%)</option>
                        <option value="flat">Flat Amount (₹)</option>
                      </select>
                    </div>
                    <div style={{ marginBottom: '15px' }}>
                      <label>Discount Value</label>
                      <input type="number" required value={discountValue} onChange={e => setDiscountValue(e.target.value)} style={{ width: '100%', padding: '8px' }} />
                    </div>
                    <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Create Coupon</button>
                  </form>
                </div>

                <div style={{ background: '#f8f9fa', padding: '20px', borderRadius: '8px', border: '1px solid #ddd' }}>
                  <h3>Active Coupons</h3>
                  {coupons.length === 0 ? <p>No active coupons.</p> : (
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                      {coupons.map(c => (
                        <li key={c._id} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #ddd' }}>
                          <strong>{c.code}</strong>
                          <span>{c.discountType === 'percentage' ? `${c.discountValue}% OFF` : `₹${c.discountValue} OFF`}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              <h3 style={{ marginTop: '40px' }}>Featured Products (Toggle)</h3>
              <div style={{ overflowX: 'auto', marginTop: '10px' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ background: '#f8f9fa', textAlign: 'left' }}>
                      <th style={{ padding: '12px', borderBottom: '2px solid #ddd' }}>Item Name</th>
                      <th style={{ padding: '12px', borderBottom: '2px solid #ddd' }}>Featured?</th>
                    </tr>
                  </thead>
                  <tbody>
                    {menuItems.map(item => (
                      <tr key={item._id} style={{ borderBottom: '1px solid #eee' }}>
                        <td style={{ padding: '12px' }}>{item.name}</td>
                        <td style={{ padding: '12px' }}>
                          <input 
                            type="checkbox" 
                            checked={item.isFeatured || false} 
                            onChange={(e) => handleUpdateInventory(item._id, 'isFeatured', e.target.checked)}
                            style={{ transform: 'scale(1.5)', marginLeft: '10px' }}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* CUSTOMERS TAB */}
          {activeTab === 'customers' && (
            <div>
              <h2>Registered Customers</h2>
              <div style={{ overflowX: 'auto', marginTop: '20px' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ background: '#f8f9fa', textAlign: 'left' }}>
                      <th style={{ padding: '12px', borderBottom: '2px solid #ddd' }}>Name</th>
                      <th style={{ padding: '12px', borderBottom: '2px solid #ddd' }}>Email</th>
                      <th style={{ padding: '12px', borderBottom: '2px solid #ddd' }}>Role</th>
                      <th style={{ padding: '12px', borderBottom: '2px solid #ddd' }}>Joined</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map(u => (
                      <tr key={u._id} style={{ borderBottom: '1px solid #eee' }}>
                        <td style={{ padding: '12px' }}>{u.name}</td>
                        <td style={{ padding: '12px' }}>{u.email}</td>
                        <td style={{ padding: '12px' }}>
                          <span style={{ padding: '3px 8px', background: u.role === 'admin' ? '#ffeeba' : '#e2e3e5', borderRadius: '12px', fontSize: '0.8rem' }}>
                            {u.role}
                          </span>
                        </td>
                        <td style={{ padding: '12px', color: '#666', fontSize: '0.9rem' }}>
                          {new Date(u.createdAt).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default AdminDashboard;
