const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Simple test route
app.get('/health', (req, res) => {
  res.json({ 
    status: 'API Gateway is running',
    services: {
      user: 'http://user-service:3001',
      product: 'http://product-service:3002',
      order: 'http://order-service:3003'
    },
    timestamp: new Date().toISOString()
  });
});

// Test user service proxy manually
app.use('/api/users', async (req, res) => {
  try {
    const response = await fetch(`http://user-service:3001${req.url}`, {
      method: req.method,
      headers: {
        'Content-Type': 'application/json',
      },
      body: req.method !== 'GET' ? JSON.stringify(req.body) : undefined
    });
    
    const data = await response.json();
    res.status(response.status).json(data);
  } catch (error) {
    console.error('User service error:', error);
    res.status(500).json({ error: 'User service unavailable' });
  }
});

// Test product service proxy manually
app.use('/api/products', async (req, res) => {
  try {
    const response = await fetch(`http://product-service:3002${req.url}`, {
      method: req.method,
      headers: {
        'Content-Type': 'application/json',
      },
      body: req.method !== 'GET' ? JSON.stringify(req.body) : undefined
    });
    
    const data = await response.json();
    res.status(response.status).json(data);
  } catch (error) {
    console.error('Product service error:', error);
    res.status(500).json({ error: 'Product service unavailable' });
  }
});

// Order service proxy
app.use('/api/orders', createProxyMiddleware({
  target: 'http://order-service:3003',
  changeOrigin: true,
  pathRewrite: {
    '^/api/orders': '/api/orders'
  },
  onError: (err, req, res) => {
    console.error('Order Service Proxy Error:', err.message);
    res.status(503).json({ 
      error: 'Order service unavailable',
      details: err.message 
    });
  }
}));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`API Gateway running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/health`);
});