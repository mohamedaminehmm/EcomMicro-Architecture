# Microservices E-commerce Application

## 📋 Project Overview
A full-stack microservices e-commerce application demonstrating:
- **5 Independent Microservices**
- **Multiple Database Technologies** (PostgreSQL + MongoDB)
- **Docker Containerization**
- **Vue.js Frontend** with 4 interfaces
- **REST API Architecture**

## 🏗️ Architecture
┌─────────────┐   ┌─────────────────────┐     ┌───────────────────┐
│ Frontend    │──▶│ API Gateway         │────▶│ Microservices     │
│ (Vue.js)    │   │(Node.js) ││(Node.js)│     │                   │
└─────────────┘   └─────────────────────┘     └───────────────────┘
│
┌─────────────┐     ┌──────────────────┐      ┌────┴────┐
│ MongoDB     │◀────│ Order││PostgreSQL│      │         │
│ (Products)  │     │ Service          │◀────▶│ (Users) │
└─────────────┘     └──────────────────┘      └─────────┘

Services : 

Service	        Port	Database	     Description
Frontend	    8080	-	             Vue.js user interface
API Gateway	    3000	-	             Request routing layer
User Service	3001	PostgreSQL	     User authentication & management
Product Service	3002	MongoDB	Product  catalog management
Order Service	3003	MongoDB	Order     processing & payment simulation

microservices-app1/
├── frontend/              # Vue.js application
├── backend/
│   ├── user-service/     # User management (PostgreSQL)
│   ├── product-service/  # Product management (MongoDB)
│   ├── order-service/    # Order processing (MongoDB)
│   └── api-gateway/      # API routing
├── docker-compose.yml    # Service orchestration
└── README.md             # This file

# Start all services
docker-compose up --build -d

# Access the application
# Frontend: http://localhost:8080
# API Gateway: http://localhost:3000

