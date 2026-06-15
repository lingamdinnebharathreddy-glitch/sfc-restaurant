const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  qty: { type: Number, required: true },
  imageUrl: { type: String, required: true },
  price: { type: Number, required: true },
  menuItem: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'MenuItem',
    required: false
  }
});

const orderSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User'
  },
  orderItems: [orderItemSchema],
  shippingAddress: {
    address: { type: String, required: true },
    city: { type: String, required: false },
    postalCode: { type: String, required: false }
  },
  phone: { type: String, required: true },
  paymentMethod: {
    type: String,
    required: true,
    default: 'Cash On Delivery'
  },
  totalPrice: {
    type: Number,
    required: true,
    default: 0.0
  },
  paymentStatus: {
    type: String,
    enum: ['Pending', 'Success', 'Failed'],
    default: 'Pending'
  },
  deliveryPartner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  couponApplied: { type: String },
  discountAmount: { type: Number, default: 0 },
  pointsEarned: { type: Number, default: 0 },
  pointsRedeemed: { type: Number, default: 0 },
  estimatedDeliveryTime: { type: Date },
  notes: {
    type: String,
    required: false
  },
  status: {
    type: String,
    required: true,
    enum: ['Order Received', 'Preparing', 'Assigned To Delivery Partner', 'Out For Delivery', 'Delivered', 'Cancelled', 'Rejected', 'Accepted'],
    default: 'Order Received'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Order', orderSchema);
