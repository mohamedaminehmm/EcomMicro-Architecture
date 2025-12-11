<template>
  <div class="container">
    <div class="card" style="max-width: 400px; margin: 100px auto;">
      <h2 style="text-align: center; margin-bottom: 2rem;">Login</h2>
      
      <div v-if="error" class="alert alert-error">
        {{ error }}
      </div>

      <form @submit.prevent="login">
        <div class="form-group">
          <label>Email:</label>
          <input type="email" v-model="email" required>
        </div>
        
        <div class="form-group">
          <label>Password:</label>
          <input type="password" v-model="password" required>
        </div>

        <button type="submit" class="btn btn-primary" style="width: 100%;">
          Login
        </button>
      </form>

      <p style="text-align: center; margin-top: 1rem;">
        Don't have an account? 
        <a href="#" @click="showRegister = !showRegister" style="color: #3498db;">
          {{ showRegister ? 'Login' : 'Register' }}
        </a>
      </p>

      <div v-if="showRegister" style="margin-top: 2rem;">
        <h3 style="text-align: center; margin-bottom: 1rem;">Register</h3>
        <form @submit.prevent="register">
          <div class="form-group">
            <label>Username:</label>
            <input type="text" v-model="registerData.username" required>
          </div>
          
          <div class="form-group">
            <label>Email:</label>
            <input type="email" v-model="registerData.email" required>
          </div>
          
          <div class="form-group">
            <label>Password:</label>
            <input type="password" v-model="registerData.password" required>
          </div>

          <button type="submit" class="btn btn-primary" style="width: 100%;">
            Register
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import axios from 'axios'

const API_BASE = "http://localhost:3001";

export default {
  name: 'Login',
  data() {
    return {
      email: '',
      password: '',
      error: '',
      showRegister: false,
      registerData: {
        username: '',
        email: '',
        password: ''
      }
    }
  },
  methods: {
    async login() {
      try {
        const response = await axios.post(`${API_BASE}/api/users/login`, {
          email: this.email,
          password: this.password
        })
        
        localStorage.setItem('token', response.data.token)
        localStorage.setItem('user', JSON.stringify(response.data.user))
        this.$router.push('/products')
      } catch (error) {
        this.error = error.response?.data?.error || 'Login failed'
      }
    },
    
    async register() {
      try {
        await axios.post(`${API_BASE}/api/users/register`, this.registerData)
        this.error = ''
        this.showRegister = false
        this.registerData = { username: '', email: '', password: '' }
        alert('Registration successful! Please login.')
      } catch (error) {
        this.error = error.response?.data?.error || 'Registration failed'
      }
    }
  }
}
</script>
