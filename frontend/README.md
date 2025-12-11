# Frontend Application

## 🎯 Application Overview
Vue.js 3 single-page application with 4 interfaces for the microservices e-commerce platform.

## 🖥️ Interfaces
1. **Login/Register** - User authentication
2. **Products** - Product management (CRUD operations)
3. **Orders** - Order placement and payment simulation
4. **Database** - View PostgreSQL users and MongoDB products

## 🔗 Dependencies
- **API Gateway** (`http://localhost:3000`)
- **Vue.js 3** + Vue Router
- **Axios** for HTTP requests

## 🔧 Environment Variables
Copy `.env.example` to `.env` and configure:
```bash
VUE_APP_API_BASE=http://localhost:3000
VUE_APP_TITLE=Microservices E-commerce