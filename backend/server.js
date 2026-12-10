require('dotenv').config();
const path = require('path');
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const Partner = require('./models/Partner');
const Order = require('./models/Order');
const { partners: seedPartners, orders: seedOrders } = require('./data');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/nassayeh_delivery';

const ORDER_STAGES = [
  'Order Confirmed',
  'Preparing Items',
  'Rider on the Way',
  'Delivered'
];

// Connect to MongoDB (cached for serverless + local)
let isSeeded = false;
async function connectDB() {
  if (mongoose.connection.readyState === 1) return;
  await mongoose.connect(MONGO_URI);
  console.log('Connected to MongoDB');
  if (!isSeeded) {
    const partnerCount = await Partner.countDocuments();
    if (partnerCount === 0) {
      await Partner.insertMany(seedPartners);
      await Order.insertMany(seedOrders);
      console.log('Database was empty — auto-seeded initial partners and orders.');
    }
    isSeeded = true;
  }
}

// Middleware
app.use(cors());
app.use(express.json());
app.use('/api', async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    res.status(500).json({ error: 'Database connection failed', details: err.message });
  }
});

// Serve Phase 1 & Phase 2 frontend files
app.use(express.static(path.join(__dirname, '../frontend')));

// Helper to validate MongoDB ObjectId
function isValidId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

// ==========================================
// Main Collection Routes: /api/partners
// ==========================================

// GET /api/partners — get all partners with optional filters (?category=, ?search=, ?freeDelivery=true)
app.get('/api/partners', async (req, res) => {
  try {
    const { category, search, freeDelivery } = req.query;
    const filter = {};

    if (category && category !== 'all') {
      filter.category = category;
    }

    if (freeDelivery === 'true') {
      filter.deliveryFee = 0;
    }

    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), 'i');
      filter.$or = [
        { name: regex },
        { tag: regex },
        { description: regex },
        { 'items.name': regex }
      ];
    }

    const partners = await Partner.find(filter).sort({ createdAt: -1 });
    res.json(partners);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch partners', details: err.message });
  }
});

// GET /api/partners/:id — get a single partner
app.get('/api/partners/:id', async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidId(id)) {
      return res.status(400).json({ error: 'Invalid partner ID format' });
    }

    const partner = await Partner.findById(id);
    if (!partner) {
      return res.status(404).json({ error: 'Partner not found' });
    }

    res.json(partner);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch partner', details: err.message });
  }
});

// POST /api/partners — create a new partner
app.post('/api/partners', async (req, res) => {
  try {
    const {
      name,
      category,
      tag,
      rating,
      deliveryTime,
      deliveryFee,
      description,
      address,
      img,
      items
    } = req.body;

    if (!name || !category || !tag || !deliveryTime || !description || !address) {
      return res.status(400).json({
        error: 'Missing required fields: name, category, tag, deliveryTime, description, and address are required.'
      });
    }

    const partner = await Partner.create({
      name,
      category,
      tag,
      rating: rating !== undefined ? Number(rating) : 4.5,
      deliveryTime,
      deliveryFee: deliveryFee !== undefined ? Number(deliveryFee) : 15,
      description,
      address,
      img: img && img.trim() ? img.trim() : undefined,
      items: Array.isArray(items) ? items : []
    });

    res.status(201).json(partner);
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ error: err.message });
    }
    res.status(500).json({ error: 'Failed to create partner', details: err.message });
  }
});

// PUT /api/partners/:id — update a partner
app.put('/api/partners/:id', async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidId(id)) {
      return res.status(400).json({ error: 'Invalid partner ID format' });
    }

    const updated = await Partner.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true
    });

    if (!updated) {
      return res.status(404).json({ error: 'Partner not found' });
    }

    res.json(updated);
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ error: err.message });
    }
    res.status(500).json({ error: 'Failed to update partner', details: err.message });
  }
});

// DELETE /api/partners/:id — delete a partner
app.delete('/api/partners/:id', async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidId(id)) {
      return res.status(400).json({ error: 'Invalid partner ID format' });
    }

    const deleted = await Partner.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ error: 'Partner not found' });
    }

    res.json({ message: 'Partner deleted successfully', deleted });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete partner', details: err.message });
  }
});

// ==========================================
// Second Collection Routes: /api/orders
// ==========================================

// GET /api/orders — get all orders (optionally filter by ?orderCode=)
app.get('/api/orders', async (req, res) => {
  try {
    const { orderCode } = req.query;
    const filter = {};
    if (orderCode && orderCode.trim()) {
      const normalized = orderCode.trim().startsWith('#')
        ? orderCode.trim()
        : '#' + orderCode.trim();
      filter.orderCode = new RegExp(`^${normalized}$`, 'i');
    }

    const orders = await Order.find(filter).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch orders', details: err.message });
  }
});

// POST /api/orders — create a new order
app.post('/api/orders', async (req, res) => {
  try {
    const {
      orderCode,
      customerName,
      phone,
      deliveryAddress,
      items,
      deliveryFee,
      promoCode,
      notes
    } = req.body;

    if (!customerName || !phone || !deliveryAddress) {
      return res.status(400).json({
        error: 'Missing required fields: customerName, phone, and deliveryAddress are required.'
      });
    }

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'Order must include at least one item.' });
    }

    const subtotal = items.reduce(
      (sum, item) => sum + Number(item.price || 0) * Number(item.qty || 1),
      0
    );
    const fee = deliveryFee !== undefined ? Number(deliveryFee) : 20;
    const cleanPromo = (promoCode || '').trim().toUpperCase();
    const discount = cleanPromo === 'TALAB10' ? Math.round(subtotal * 0.1) : 0;
    const total = Math.max(0, subtotal + fee - discount);

    const generatedCode =
      orderCode && orderCode.trim()
        ? orderCode.trim()
        : `#TG-${Math.floor(1000 + Math.random() * 9000)}`;

    const order = await Order.create({
      orderCode: generatedCode,
      customerName,
      phone,
      deliveryAddress,
      items,
      subtotal,
      deliveryFee: fee,
      discount,
      total,
      promoCode: cleanPromo,
      notes: notes || '',
      status: 'Order Confirmed'
    });

    res.status(201).json(order);
  } catch (err) {
    if (err.name === 'ValidationError' || err.code === 11000) {
      return res.status(400).json({ error: err.message });
    }
    res.status(500).json({ error: 'Failed to create order', details: err.message });
  }
});

// PATCH /api/orders/:id/advance — advance order tracking stage
app.patch('/api/orders/:id/advance', async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidId(id)) {
      return res.status(400).json({ error: 'Invalid order ID format' });
    }

    const order = await Order.findById(id);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    const currentIndex = ORDER_STAGES.indexOf(order.status);
    const nextIndex = (currentIndex + 1) % ORDER_STAGES.length;
    order.status = ORDER_STAGES[nextIndex];
    await order.save();

    res.json(order);
  } catch (err) {
    res.status(500).json({ error: 'Failed to advance order status', details: err.message });
  }
});

// Start local/Render server (Vercel invokes the exported app directly)
if (!process.env.VERCEL) {
  connectDB()
    .then(() => {
      app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
      });
    })
    .catch((err) => {
      console.error('MongoDB connection error:', err);
      process.exit(1);
    });
}

module.exports = app;
