const mongoose = require('mongoose');
const User = require('./models/User');
const bcrypt = require('bcryptjs');

mongoose.connect('mongodb+srv://sfc-user:sfc-pass-123@cluster0.b7uof.mongodb.net/sfc_db?retryWrites=true&w=majority').then(async () => {
  const password = await bcrypt.hash('123456', 10);
  
  await User.deleteMany({ email: { $in: ['admin@sfc.com', 'delivery@sfc.com', 'test@sfc.com'] } });
  
  await User.create([
    { name: 'Admin User', email: 'admin@sfc.com', phone: '9999999999', password, role: 'admin' },
    { name: 'Delivery Partner', email: 'delivery@sfc.com', phone: '8888888888', password, role: 'delivery_partner' },
    { name: 'Test Customer', email: 'test@sfc.com', phone: '7777777777', password, role: 'customer' }
  ]);
  
  console.log('Seed successful');
  process.exit();
}).catch(console.error);
