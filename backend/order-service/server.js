const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const axios = require('axios');

const app = express();
app.use(express.json());
app.use(cors());

// MongoDB connection - Using same MongoDB instance, different database
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://admin:password@mongodb:27017/orderdb?authSource=admin';

// Connection with retry logic
const connectWithRetry = async (retries = 5, delay = 3000) => {
  for (let i = 0; i < retries; i++) {
    try {
      await mongoose.connect(MONGODB_URI, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      });
      console.log('Connected to Order MongoDB');
      return;
    } catch (error) {
      console.log(`Order MongoDB connection attempt ${i + 1} failed: ${error.message}`);
      if (i < retries - 1) {
        console.log(`Retrying in ${delay}ms...`);
        await new Promise(resolve => setTimeout(resolve, delay));
      } else {
        throw error;
      }
    }
  }
};

// Order Schema
const orderSchema = new mongoose.Schema({
  userId: { type: Number, required: true },
  productId: { type: String, required: true },
  productName: { type: String, required: true },
  quantity: { type: Number, required: true, min: 1 },
  price: { type: Number, required: true },
  total: { type: Number, required: true },
  status: { 
    type: String, 
    enum: ['payment_pending', 'pending', 'completed', 'cancelled'],
    default: 'payment_pending'
  },
  orderDate: { type: Date, default: Date.now }
});

const Order = mongoose.model('Order', orderSchema);

// Routes

// Get all orders
app.get('/api/orders', async (req, res) => {
  try {
    const orders = await Order.find().sort({ orderDate: -1 });
    res.json(orders);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Get orders by user
app.get('/api/orders/user/:userId', async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.params.userId }).sort({ orderDate: -1 });
    res.json(orders);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Create new order
app.post('/api/orders', async (req, res) => {
  try {
    const { userId, productId, productName, quantity, price } = req.body;
    const total = price * quantity;
    
    const order = new Order({
      userId,
      productId,
      productName,
      quantity,
      price,
      total,
      status: 'payment_pending'
    });
    
    await order.save();
    
    res.status(201).json({ 
      message: 'Order created! Please complete payment.', 
      order 
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Process payment
app.post('/api/orders/:id/pay', async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    
    if (order.status !== 'payment_pending') {
      return res.status(400).json({ error: 'Order already paid or cancelled' });
    }
    
    // Simulate payment processing
    order.status = 'completed';
    await order.save();
    
    res.json({ 
      message: 'Payment successful! Order completed.', 
      order 
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Delete order
app.delete('/api/orders/:id', async (req, res) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json({ message: 'Order deleted', order });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Update order status
app.patch('/api/orders/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    
    res.json({ message: 'Order status updated', order });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Order statistics
app.get('/api/orders/stats', async (req, res) => {
  try {
    const totalOrders = await Order.countDocuments();
    const completedOrders = await Order.countDocuments({ status: 'completed' });
    const pendingPaymentOrders = await Order.countDocuments({ status: 'payment_pending' });
    const pendingOrders = await Order.countDocuments({ status: 'pending' });
    const totalRevenue = await Order.aggregate([
      { $match: { status: 'completed' } },
      { $group: { _id: null, total: { $sum: '$total' } } }
    ]);
    
    res.json({
      totalOrders,
      completedOrders,
      pendingPaymentOrders,
      pendingOrders,
      cancelledOrders: totalOrders - completedOrders - pendingPaymentOrders - pendingOrders,
      totalRevenue: totalRevenue[0]?.total || 0
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 3003;
app.listen(PORT, async () => {
  console.log('Attempting to connect to Order MongoDB...');
  await connectWithRetry();
  console.log(`Order service running on port ${PORT}`);
});