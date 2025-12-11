# Product Service

## 🎯 Service Overview
Manages product catalog and inventory using MongoDB.

## 🔗 Dependencies
- **MongoDB Database** (`mongodb:27017`)
- **Communicates with**: API Gateway only

## 🌐 API Endpoints
| Method | Endpoint              | Description        |
|--------|-----------------------|--------------------|
| GET    | `/api/products`       | List all products  |
| POST   | `/api/products`       | Create new product |
| DELETE | `/api/products/:id`   | Delete product     |
| GET    | `/api/products/stats` | Product statistics |

## 🔧 Environment Variables
Copy `.env.example` to `.env` and configure:
```bash
MONGODB_URI=mongodb://admin:password@mongodb:27017/productdb?authSource=admin
PORT=3002