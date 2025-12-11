# API Gateway

## 🎯 Service Overview
Single entry point that routes requests to appropriate microservices.

## 🔗 Dependencies
- **User Service** (`user-service:3001`)
- **Product Service** (`product-service:3002`)
- **Order Service** (`order-service:3003`)

## 🌐 Routing Table
| Path Pattern     | Target Service        | Description         |
|------------------|-----------------------|---------------------|
| `/api/users/*`   | `user-service:3001`   | User authentication |
| `/api/products/*`| `product-service:3002`| Product management  |
| `/api/orders/*`  | `order-service:3003`  | Order processing    |

## 🔧 Environment Variables
Copy `.env.example` to `.env` and configure:
```bash
PORT=3000
USER_SERVICE_URL=http://user-service:3001
PRODUCT_SERVICE_URL=http://product-service:3002
ORDER_SERVICE_URL=http://order-service:3003