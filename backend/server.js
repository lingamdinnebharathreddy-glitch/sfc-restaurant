const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

// Load env vars
dotenv.config();

const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*', // For dev, allow all
    methods: ['GET', 'POST', 'PUT']
  }
});

// Set io inside app so routes can access it
app.set('io', io);

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/menu', require('./routes/menuRoutes'));
app.use('/api/reservations', require('./routes/reservationRoutes'));
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/orders', require('./routes/orderRoutes'));
app.use('/api/payments', require('./routes/paymentRoutes'));
app.use('/api/delivery', require('./routes/deliveryRoutes'));
app.use('/api/reviews', require('./routes/reviewRoutes'));
app.use('/api/marketing', require('./routes/marketingRoutes'));
app.use('/api/notifications', require('./routes/notificationRoutes').router);

// Socket.io connection logic
io.on('connection', (socket) => {
  console.log('New client connected via socket.io');
  socket.on('disconnect', () => {
    console.log('Client disconnected');
  });
});

// Connect to MongoDB
const { MongoMemoryServer } = require('mongodb-memory-server');

const connectDB = async () => {
  try {
    // Attempt connecting to Atlas first (short timeout)
    await mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 3000 });
    console.log('MongoDB Atlas Connected...');
  } catch (err) {
    console.log('Atlas connection failed, falling back to In-Memory DB:', err.message);
    const mongoServer = await MongoMemoryServer.create();
    const mongoUri = mongoServer.getUri();
    await mongoose.connect(mongoUri);
    console.log('MongoDB In-Memory Server Connected... (Development/Fallback Mode)');

    // Seed Data into Memory Server
    const User = require('./models/User');
    const MenuItem = require('./models/MenuItem');
    const bcrypt = require('bcryptjs');

    const adminExists = await User.findOne({ email: 'admin@sfc.com' });
    if (!adminExists) {
      await User.create({ name: 'Admin', email: 'admin@sfc.com', phone: '9999999999', password: 'admin123', role: 'admin' });
      await User.create({ name: 'Test Customer', email: 'customer@sfc.com', phone: '8888888888', password: 'customer123', role: 'customer' });
      await User.create({ name: 'Delivery Partner', email: 'delivery@sfc.com', phone: '7777777777', password: 'delivery123', role: 'delivery_partner' });
      console.log('Seeded Users (admin@sfc.com, customer@sfc.com, delivery@sfc.com)');
    }

    // Always drop and re-seed to guarantee fresh images
    await MenuItem.deleteMany({});
    const { menuData } = require('../frontend/src/data/menuData.js');
    await MenuItem.insertMany(menuData);
    console.log(`Seeded ${menuData.length} menu items.`);

  }
};

connectDB();

// Start server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
