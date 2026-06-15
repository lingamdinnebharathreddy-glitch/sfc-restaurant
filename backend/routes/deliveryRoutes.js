const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

// Middleware to protect routes
const protect = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ message: 'Not authorized' });
    const jwt = require('jsonwebtoken');
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    req.user = await require('../models/User').findById(decoded.id).select('-password');
    next();
  } catch (error) {
    res.status(401).json({ message: 'Token failed' });
  }
};

const deliveryPartner = (req, res, next) => {
  if (req.user && req.user.role === 'delivery_partner') {
    next();
  } else {
    res.status(401).json({ message: 'Not authorized as a delivery partner' });
  }
};

// @route   GET /api/delivery/orders
// @desc    Get orders assigned to delivery partner OR orders ready to be picked up
// @access  Private/DeliveryPartner
router.get('/orders', protect, deliveryPartner, async (req, res) => {
  try {
    // Delivery partner can see their assigned orders, or orders waiting to be assigned
    const orders = await Order.find({
      $or: [
        { deliveryPartner: req.user._id },
        { status: 'Assigned To Delivery Partner', deliveryPartner: { $exists: false } }
      ]
    }).populate('user', 'name phone email').sort({ createdAt: -1 });
    
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   PUT /api/delivery/orders/:id/status
// @desc    Update order delivery status
// @access  Private/DeliveryPartner
router.put('/orders/:id/status', protect, deliveryPartner, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (order) {
      order.status = req.body.status || order.status;
      // If accepting an order, assign it to this partner
      if (req.body.status === 'Out For Delivery' && !order.deliveryPartner) {
        order.deliveryPartner = req.user._id;
      }
      
      const updatedOrder = await order.save();
      
      // Emit socket event if io is available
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
