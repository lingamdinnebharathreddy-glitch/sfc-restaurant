const express = require('express');
const router = express.Router();
const Coupon = require('../models/Coupon');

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

const admin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(401).json({ message: 'Not authorized as admin' });
  }
};

// @route   POST /api/marketing/coupons
// @desc    Create new coupon
// @access  Private/Admin
router.post('/coupons', protect, admin, async (req, res) => {
  try {
    const { code, discountType, discountValue } = req.body;
    const coupon = new Coupon({ code, discountType, discountValue });
    await coupon.save();
    res.status(201).json(coupon);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/marketing/coupons
// @desc    Get all coupons
// @access  Private/Admin
router.get('/coupons', protect, admin, async (req, res) => {
  try {
    const coupons = await Coupon.find({});
    res.json(coupons);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   POST /api/marketing/apply-coupon
// @desc    Apply coupon
// @access  Private
router.post('/apply-coupon', protect, async (req, res) => {
  try {
    const { code, orderTotal } = req.body;
    const coupon = await Coupon.findOne({ code, isActive: true });
    
    if (!coupon) {
      return res.status(400).json({ message: 'Invalid or expired coupon code' });
    }

    let discountAmount = 0;
    if (coupon.discountType === 'percentage') {
      discountAmount = (orderTotal * coupon.discountValue) / 100;
    } else {
      discountAmount = coupon.discountValue;
    }

    res.json({ coupon, discountAmount });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
