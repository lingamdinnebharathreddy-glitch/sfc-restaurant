const express = require('express');
const router = express.Router();
const Review = require('../models/Review');
const MenuItem = require('../models/MenuItem');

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

// @route   POST /api/reviews
// @desc    Create new review
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const { menuItemId, rating, comment } = req.body;

    const review = new Review({
      user: req.user._id,
      menuItem: menuItemId,
      rating: Number(rating),
      comment
    });

    await review.save();

    // Recalculate average rating for the MenuItem
    const reviews = await Review.find({ menuItem: menuItemId });
    const numReviews = reviews.length;
    const averageRating = reviews.reduce((acc, item) => item.rating + acc, 0) / numReviews;

    const menuItem = await MenuItem.findById(menuItemId);
    menuItem.numReviews = numReviews;
    menuItem.averageRating = averageRating;
    await menuItem.save();

    res.status(201).json({ message: 'Review added successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/reviews/:productId
// @desc    Get reviews for a product
// @access  Public
router.get('/:productId', async (req, res) => {
  try {
    const reviews = await Review.find({ menuItem: req.params.productId }).populate('user', 'name');
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
