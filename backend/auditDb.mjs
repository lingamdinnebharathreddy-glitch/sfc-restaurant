import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

const uri = process.env.MONGO_URI;

mongoose.connect(uri)
  .then(async () => {
    console.log('MongoDB Connected');
    const db = mongoose.connection.db;
    const items = await db.collection('menus').find({}).toArray();
    
    console.log(`Found ${items.length} items in DB`);
    console.log('Product Name | Category | Image URL');
    console.log('--------------------------------------------------');
    items.forEach(item => {
      console.log(`${item.name} | ${item.category} | ${item.imageUrl}`);
    });
    
    process.exit(0);
  })
  .catch(err => {
    console.error(err);
    process.exit(1);
  });
