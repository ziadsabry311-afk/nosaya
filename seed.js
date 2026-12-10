require('dotenv').config();
const mongoose = require('mongoose');
const Partner = require('./models/Partner');
const Order = require('./models/Order');
const { partners, orders } = require('./data');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/nassayeh_delivery';

async function seedDatabase() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB:', MONGO_URI);

    await Partner.deleteMany({});
    await Order.deleteMany({});

    const insertedPartners = await Partner.insertMany(partners);
    const insertedOrders = await Order.insertMany(orders);

    console.log(`Seeded ${insertedPartners.length} partners and ${insertedOrders.length} orders.`);
    process.exit(0);
  } catch (err) {
    console.error('Error seeding database:', err);
    process.exit(1);
  }
}

seedDatabase();
