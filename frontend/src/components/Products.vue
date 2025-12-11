<template>
  <div class="container">
    <h1>Product Management</h1>
    
    <div class="card">
      <h2>Add New Product</h2>
      <form @submit.prevent="addProduct">
        <div class="form-group">
          <label>Product Name:</label>
          <input type="text" v-model="newProduct.name" required>
        </div>
        
        <div class="form-group">
          <label>Description:</label>
          <textarea v-model="newProduct.description" rows="3"></textarea>
        </div>
        
        <div class="form-group">
          <label>Price:</label>
          <input type="number" v-model="newProduct.price" step="0.01" required>
        </div>
        
        <div class="form-group">
          <label>Category:</label>
          <input type="text" v-model="newProduct.category">
        </div>
        
        <div class="form-group">
          <label>
            <input type="checkbox" v-model="newProduct.inStock"> In Stock
          </label>
        </div>

        <button type="submit" class="btn btn-primary">Add Product</button>
      </form>
    </div>

    <div class="card">
      <h2>Products List</h2>
      
      <div v-if="message" class="alert alert-success">
        {{ message }}
      </div>
      
      <div v-if="error" class="alert alert-error">
        {{ error }}
      </div>

      <table class="table" v-if="products.length">
        <thead>
          <tr>
            <th>Name</th>
            <th>Description</th>
            <th>Price</th>
            <th>Category</th>
            <th>Stock</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="product in products" :key="product._id">
            <td>{{ product.name }}</td>
            <td>{{ product.description }}</td>
            <td>${{ product.price }}</td>
            <td>{{ product.category }}</td>
            <td>
              <span :style="{ color: product.inStock ? 'green' : 'red' }">
                {{ product.inStock ? 'In Stock' : 'Out of Stock' }}
              </span>
            </td>
            <td>
              <button 
                @click="deleteProduct(product._id)" 
                class="btn btn-danger"
              >
                Delete
              </button>
            </td>
          </tr>
        </tbody>
      </table>
      
      <p v-else>No products found.</p>
    </div>
  </div>
</template>

<script>
import axios from 'axios'

const API_BASE = "http://localhost:3002";

export default {
  name: 'Products',
  data() {
    return {
      products: [],
      newProduct: {
        name: '',
        description: '',
        price: 0,
        category: '',
        inStock: true
      },
      message: '',
      error: ''
    }
  },
  async mounted() {
    await this.loadProducts()
  },
  methods: {
    async loadProducts() {
      try {
        const response = await axios.get(`${API_BASE}/api/products`)
        this.products = response.data
      } catch (error) {
        this.error = 'Failed to load products'
      }
    },
    
    async addProduct() {
      try {
        await axios.post(`${API_BASE}/api/products`, this.newProduct)
        this.message = 'Product added successfully!'
        this.newProduct = { name: '', description: '', price: 0, category: '', inStock: true }
        this.error = ''
        await this.loadProducts()
      } catch (error) {
        this.error = 'Failed to add product'
        this.message = ''
      }
    },
    
    async deleteProduct(id) {
      if (confirm('Are you sure you want to delete this product?')) {
        try {
          await axios.delete(`${API_BASE}/api/products/${id}`)
          this.message = 'Product deleted successfully!'
          this.error = ''
          await this.loadProducts()
        } catch (error) {
          this.error = 'Failed to delete product'
          this.message = ''
        }
      }
    }
  }
}
</script>

