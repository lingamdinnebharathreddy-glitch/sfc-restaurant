const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const Notification = require('../models/Notification');
const User = require('../models/User');

// Minimal Auth Middleware for demonstration (Assuming JWT passed in header)
// In a real app, this should securely verify the token
const protect = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ message: 'Not authorized, no token' });
    
    const jwt = require('jsonwebtoken');
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await require('../models/User').findById(decoded.id).select('-password');
    next();
  } catch (error) {
    res.status(401).json({ message: 'Not authorized, token failed' });
  }
};

const admin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(401).json({ message: 'Not authorized as an admin' });
  }
};

// @route   POST /api/orders
// @desc    Create new order
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const { orderItems, shippingAddress, phone, paymentMethod, totalPrice, notes } = req.body;

    if (orderItems && orderItems.length === 0) {
      return res.status(400).json({ message: 'No order items' });
    }

    const order = new Order({
      orderItems,
      user: req.user._id,
      shippingAddress,
      phone,
      paymentMethod,
      totalPrice,
      notes
    });

    const createdOrder = await order.save();
    
    // Create notifications for all admins
    const admins = await User.find({ role: 'admin' });
    const notificationMessage = `New Order #${createdOrder._id.toString().substring(0, 6)} placed by ${req.user.name} for ₹${totalPrice}.`;
    
    for (const admin of admins) {
      const notif = new Notification({
        user: admin._id,
        message: notificationMessage,
        type: 'order'
      });
      await notif.save();
      
      if (req.app.get('io')) {
        req.app.get('io').emit('newNotification', notif);
      }
    }

    // Broadcast new order to Admin Dashboard via WebSocket
    if (req.app.get('io')) {
      req.app.get('io').emit('newOrder', createdOrder);
    }

    res.status(201).json(createdOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/orders/myorders
// @desc    Get logged in user orders
// @access  Private
router.get('/myorders', protect, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/orders
// @desc    Get all orders
// @access  Private/Admin
router.get('/', protect, admin, async (req, res) => {
  try {
    const orders = await Order.find({}).populate('user', 'id name email').sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/orders/analytics
// @desc    Get order analytics
// @access  Private/Admin
router.get('/analytics', protect, admin, async (req, res) => {
  try {
    const orders = await Order.find({});
    const totalOrders = orders.length;
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayOrders = orders.filter(o => o.createdAt >= today).length;
    
    const oneWeekAgo = new Date(today);
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    const weeklyOrders = orders.filter(o => o.createdAt >= oneWeekAgo).length;

    const oneMonthAgo = new Date(today);
    oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);
    const monthlyOrders = orders.filter(o => o.createdAt >= oneMonthAgo).length;
    
    // Total Revenue
    const revenue = orders.reduce((acc, order) => acc + order.totalPrice, 0);

    // Most ordered products
    const productCounts = {};
    orders.forEach(order => {
      order.orderItems.forEach(item => {
        if (productCounts[item.name]) {
          productCounts[item.name] += item.qty;
        } else {
          productCounts[item.name] = item.qty;
        }
      });
    });
    
    const mostOrderedProducts = Object.keys(productCounts)
      .map(name => ({ name, count: productCounts[name] }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5); // top 5

    res.json({ totalOrders, todayOrders, weeklyOrders, monthlyOrders, revenue, mostOrderedProducts });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/orders/:id
// @desc    Get order by ID
// @access  Private
router.get('/:id', protect, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('user', 'name email');
    if (order) {
      res.json(order);
    } else {
      res.status(404).json({ message: 'Order not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   PUT /api/orders/:id/status
// @desc    Update order status
// @access  Private/Admin
router.put('/:id/status', protect, admin, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (order) {
      order.status = req.body.status || order.status;
      const updatedOrder = await order.save();
      
      // Emit socket event
      if (req.app.get('io')) {
        req.app.get('io').emit('orderStatusUpdated', { orderId: order._id, status: order.status });
      }

      res.json(updatedOrder);
    } else {
      res.status(404).json({ message: 'Order not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
