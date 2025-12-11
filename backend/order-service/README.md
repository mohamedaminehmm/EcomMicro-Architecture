# Order Service

## 🎯 Service Overview
Handles order processing, payment simulation, and order management using MongoDB.

## 🔗 Dependencies
- **MongoDB Database** (`mongodb:27017`) - Separate `orderdb` database
- **Communicates with**: API Gateway only
- **References**: User IDs from User Service, Product IDs from Product Service

## 🌐 API Endpoints
| Method | Endpoint                  | Description                          |
|--------|---------------------------|--------------------------------------|
| GET    | `/api/orders`             | List all orders                      |
| GET    | `/api/orders/user/:userId`| Get user's orders                    |
| POST   | `/api/orders`             | Create new order                     |
| POST   | `/api/orders/:id/pay`     | Simulate payment (status: completed) |
| PATCH  | `/api/orders/:id/status`  | Update order status                  |
| GET    | `/api/orders/stats`       | Order statistics                     |

## 🔧 Environment Variables
Copy `.env.example` to `.env` and configure:
```bash
MONGODB_URI=mongodb://admin:password@mongodb:27017/orderdb?authSource=admin
PORT=3003