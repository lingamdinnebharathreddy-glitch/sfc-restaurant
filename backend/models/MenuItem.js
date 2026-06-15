const mongoose = require('mongoose');

const menuItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  price: { type: Number, required: true },
  category: { type: String, required: true },
  imageUrl: { type: String, default: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=400&fit=crop' },
  countInStock: { type: Number, required: true, default: 100 },
  averageRating: { type: Number, required: true, default: 0 },
  numReviews: { type: Number, required: true, default: 0 },
  isFeatured: { type: Boolean, required: true, default: false }
}, { timestamps: true });

module.exports = mongoose.model('MenuItem', menuItemSchema);
