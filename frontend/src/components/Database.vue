<template>
  <div class="container">
    <h1>Database Overview</h1>
    
    <div class="card">
      <h2>Users (PostgreSQL)</h2>
      <table class="table" v-if="users.length">
        <thead>
          <tr>
            <th>ID</th>
            <th>Username</th>
            <th>Email</th>
            <th>Created At</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="user in users" :key="user.id">
            <td>{{ user.id }}</td>
            <td>{{ user.username }}</td>
            <td>{{ user.email }}</td>
            <td>{{ new Date(user.created_at).toLocaleDateString() }}</td>
          </tr>
        </tbody>
      </table>
      <p v-else>No users found.</p>
    </div>

    <div class="card">
      <h2>Products (MongoDB)</h2>
      <table class="table" v-if="products.length">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Description</th>
            <th>Price</th>
            <th>Category</th>
            <th>In Stock</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="product in products" :key="product._id">
            <td>{{ product._id }}</td>
            <td>{{ product.name }}</td>
            <td>{{ product.description }}</td>
            <td>${{ product.price }}</td>
            <td>{{ product.category }}</td>
            <td>{{ product.inStock ? 'Yes' : 'No' }}</td>
          </tr>
        </tbody>
      </table>
      <p v-else>No products found.</p>
    </div>

    <div v-if="error" class="alert alert-error">
      {{ error }}
    </div>
  </div>
</template>

<script>
import axios from 'axios'

export default {
  name: 'Database',
  data() {
    return {
      users: [],
      products: [],
      error: ''
    }
  },
  async mounted() {
    await this.loadData()
  },
  methods: {
    async loadData() {
      try {
        const [usersResponse, productsResponse] = await Promise.all([
          axios.get('http://localhost:3001/api/users'),
          axios.get('http://localhost:3002/api/products')
        ]);
        
        this.users = usersResponse.data;
        this.products = productsResponse.data;
      } catch (error) {
        this.error = 'Failed to load database data';
      }
    }
  }
}
</script>