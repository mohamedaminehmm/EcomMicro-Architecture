<template>
  <div class="container">
    <h1>Order Management</h1>
    
    <div class="card">
      <h2>Create New Order</h2>
      <form @submit.prevent="createOrder" v-if="currentUser">
        <div class="form-group">
          <label>User ID:</label>
          <input type="number" v-model="newOrder.userId" disabled>
          <small>Logged in as: {{ currentUser.username }}</small>
        </div>
        
        <div class="form-group">
          <label>Select Product:</label>
          <select v-model="newOrder.productId" @change="selectProduct" required>
            <option value="">Select a product</option>
            <option v-for="product in availableProducts" :key="product._id" :value="product._id">
              {{ product.name }} - ${{ product.price }}
            </option>
          </select>
        </div>
        
        <div class="form-group">
          <label>Quantity:</label>
          <input type="number" v-model="newOrder.quantity" min="1" required>
        </div>
        
        <div v-if="selectedProduct" class="order-summary">
          <h3>Order Summary</h3>
          <p>Product: {{ selectedProduct.name }}</p>
          <p>Price: ${{ selectedProduct.price }}</p>
          <p>Quantity: {{ newOrder.quantity }}</p>
          <p><strong>Total: ${{ (selectedProduct.price * newOrder.quantity).toFixed(2) }}</strong></p>
        </div>

        <button type="submit" class="btn btn-primary">Place Order</button>
      </form>
      <p v-else>Please login first to place orders.</p>
    </div>

    <div class="card">
      <h2>My Orders</h2>
      
      <div v-if="message" class="alert alert-success">
        {{ message }}
      </div>
      
      <div v-if="error" class="alert alert-error">
        {{ error }}
      </div>

      <table class="table" v-if="orders.length">
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Product</th>
            <th>Quantity</th>
            <th>Price</th>
            <th>Total</th>
            <th>Status</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="order in orders" :key="order._id">
            <td>{{ order._id.substring(18) }}...</td>
            <td>{{ order.productName }}</td>
            <td>{{ order.quantity }}</td>
            <td>${{ order.price }}</td>
            <td>${{ order.total }}</td>
            <td>
              <span :class="{
                'status-payment-pending': order.status === 'payment_pending',
                'status-pending': order.status === 'pending',
                'status-completed': order.status === 'completed',
                'status-cancelled': order.status === 'cancelled'
              }">
                {{ order.status }}
              </span>
            </td>
            <td>{{ new Date(order.orderDate).toLocaleDateString() }}</td>
            <td>
              <button 
                @click="payOrder(order._id)" 
                class="btn btn-success"
                v-if="order.status === 'payment_pending'"
                style="margin-right: 5px;"
              >
                Pay Now
              </button>
              <button 
                @click="cancelOrder(order._id)" 
                class="btn btn-danger"
                v-if="order.status === 'payment_pending'"
              >
                Cancel
              </button>
              <span v-else>No actions</span>
            </td>
          </tr>
        </tbody>
      </table>
      
      <p v-else>No orders found.</p>
    </div>

    <div class="card" v-if="orderStats">
      <h2>Order Statistics</h2>
      <div class="stats-grid">
        <div class="stat-item">
          <h3>Total Orders</h3>
          <p>{{ orderStats.totalOrders }}</p>
        </div>
        <div class="stat-item">
          <h3>Completed</h3>
          <p>{{ orderStats.completedOrders }}</p>
        </div>
        <div class="stat-item">
          <h3>Pending Payment</h3>
          <p>{{ orderStats.pendingPaymentOrders }}</p>
        </div>
        <div class="stat-item">
          <h3>Total Revenue</h3>
          <p>${{ orderStats.totalRevenue.toFixed(2) }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import axios from 'axios'

const API_BASE = 'http://localhost:3003';
const API_BASE_PRODUCTS = 'http://localhost:3002';

export default {
  name: 'Orders',
  data() {
    return {
      orders: [],
      availableProducts: [],
      selectedProduct: null,
      newOrder: {
        userId: null,
        productId: '',
        productName: '',
        quantity: 1,
        price: 0
      },
      orderStats: null,
      message: '',
      error: '',
      currentUser: null
    }
  },
  async mounted() {
    this.loadCurrentUser();
    await this.loadProducts();
    await this.loadOrders();
    await this.loadStats();
  },
  methods: {
    loadCurrentUser() {
      const user = localStorage.getItem('user');
      if (user) {
        this.currentUser = JSON.parse(user);
        this.newOrder.userId = this.currentUser.id;
      }
    },
    
    async loadProducts() {
      try {
        const response = await axios.get(`${API_BASE_PRODUCTS}/api/products`);
        this.availableProducts = response.data;
      } catch (error) {
        this.error = 'Failed to load products';
      }
    },
    
    async loadOrders() {
      try {
        if (!this.currentUser) return;
        
        const response = await axios.get(`${API_BASE}/api/orders/user/${this.currentUser.id}`);
        this.orders = response.data;
      } catch (error) {
        this.error = 'Failed to load orders';
      }
    },
    
    async loadStats() {
      try {
        const response = await axios.get(`${API_BASE}/api/orders/stats`);
        this.orderStats = response.data;
      } catch (error) {
        console.error('Failed to load stats:', error);
      }
    },
    
    selectProduct() {
      this.selectedProduct = this.availableProducts.find(
        p => p._id === this.newOrder.productId
      );
      if (this.selectedProduct) {
        this.newOrder.productName = this.selectedProduct.name;
        this.newOrder.price = this.selectedProduct.price;
      }
    },
    
    async createOrder() {
      try {
        const orderData = {
          userId: this.newOrder.userId,
          productId: this.newOrder.productId,
          productName: this.newOrder.productName,
          quantity: this.newOrder.quantity,
          price: this.newOrder.price
        };
        
        const response = await axios.post(`${API_BASE}/api/orders`, orderData);
        this.message = response.data.message || 'Order placed successfully!';
        this.error = '';
        
        // Reset form
        this.newOrder = {
          userId: this.currentUser.id,
          productId: '',
          productName: '',
          quantity: 1,
          price: 0
        };
        this.selectedProduct = null;
        
        // Refresh orders and stats
        await this.loadOrders();
        await this.loadStats();
        
      } catch (error) {
        this.error = error.response?.data?.error || 'Failed to create order';
        this.message = '';
      }
    },
    
    async payOrder(orderId) {
      if (confirm('Confirm payment for this order?')) {
        try {
          const response = await axios.post(`${API_BASE}/api/orders/${orderId}/pay`);
          this.message = response.data.message;
          this.error = '';
          await this.loadOrders();
          await this.loadStats();
        } catch (error) {
          this.error = error.response?.data?.error || 'Payment failed';
          this.message = '';
        }
      }
    },
    
    async cancelOrder(orderId) {
      try {
        // First check if order is still pending payment
        const orders = await axios.get(`${API_BASE}/api/orders`);
        const order = orders.data.find(o => o._id === orderId);
        
        if (order && order.status !== 'payment_pending') {
          this.error = 'Cannot cancel - order already paid or processing';
          return;
        }
        
        if (confirm('Are you sure you want to cancel this order?')) {
          await axios.patch(`${API_BASE}/api/orders/${orderId}/status`, {
            status: 'cancelled'
          });
          this.message = 'Order cancelled successfully!';
          this.error = '';
          await this.loadOrders();
          await this.loadStats();
        }
      } catch (error) {
        this.error = 'Failed to cancel order';
        this.message = '';
      }
    }
  }
}
</script>

<style scoped>
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
}

.stat-item {
  background: #f8f9fa;
  padding: 1rem;
  border-radius: 8px;
  text-align: center;
}

.stat-item h3 {
  margin: 0 0 0.5rem 0;
  font-size: 1rem;
  color: #666;
}

.stat-item p {
  margin: 0;
  font-size: 1.5rem;
  font-weight: bold;
  color: #2c3e50;
}

.order-summary {
  background: #e8f4fd;
  padding: 1rem;
  border-radius: 8px;
  margin: 1rem 0;
}

.status-payment-pending {
  color: #3498db;
  font-weight: bold;
}

.status-pending {
  color: #f39c12;
  font-weight: bold;
}

.status-completed {
  color: #27ae60;
  font-weight: bold;
}

.status-cancelled {
  color: #e74c3c;
  font-weight: bold;
}

.btn-success {
  background: #27ae60;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
}

.btn-success:hover {
  background: #229954;
}
</style>