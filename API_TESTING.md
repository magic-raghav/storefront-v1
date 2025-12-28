# API Testing Collection - ShopHub E-Commerce

This file contains sample API requests for testing the ShopHub e-commerce application.
Use with Thunder Client, Postman, or any REST client.

---

## Setup

**Base URL:** `http://localhost:3000`

**Headers for authenticated requests:**
```
Authorization: Bearer YOUR_TOKEN_HERE
Content-Type: application/json
```

---

## 1. Authentication

### Register New User

**POST** `/api/auth/register`

**Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Expected Response (201):**
```json
{
  "success": true,
  "data": {
    "user": {
      "_id": "...",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "customer"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  },
  "message": "Registration successful"
}
```

---

### Login User

**POST** `/api/auth/login`

**Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Expected Response (200):**
```json
{
  "success": true,
  "data": {
    "user": {
      "_id": "...",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "customer",
      "avatar": null
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  },
  "message": "Login successful"
}
```

**Note:** Save the token for authenticated requests!

---

## 2. Products

### Get All Products

**GET** `/api/products`

**Query Parameters:**
- `page` (optional): Page number, default 1
- `limit` (optional): Items per page, default 12
- `category` (optional): Filter by category
- `search` (optional): Search query
- `minPrice` (optional): Minimum price
- `maxPrice` (optional): Maximum price
- `featured` (optional): true/false
- `sort` (optional): -createdAt, price, -price

**Example:**
```
GET /api/products?page=1&limit=10&category=Electronics&sort=-price
```

**Expected Response (200):**
```json
{
  "success": true,
  "data": {
    "products": [
      {
        "_id": "...",
        "name": "Wireless Headphones",
        "description": "...",
        "price": 99.99,
        "category": "Electronics",
        "images": ["..."],
        "stock": 50,
        "ratings": {
          "average": 4.5,
          "count": 120
        },
        "featured": true
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 45,
      "pages": 5
    }
  },
  "cached": false
}
```

---

### Get Single Product

**GET** `/api/products/:id`

**Example:**
```
GET /api/products/6765a3b2c1d4e5f6a7b8c9d0
```

**Expected Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "6765a3b2c1d4e5f6a7b8c9d0",
    "name": "Wireless Headphones Pro",
    "description": "Premium noise-cancelling...",
    "price": 299.99,
    "category": "Electronics",
    "subcategory": "Audio",
    "images": ["https://..."],
    "stock": 50,
    "brand": "AudioTech",
    "ratings": {
      "average": 4.7,
      "count": 234
    },
    "featured": true,
    "tags": ["wireless", "audio"],
    "createdAt": "2025-12-26T...",
    "updatedAt": "2025-12-26T..."
  },
  "cached": false
}
```

---

### Create Product (Admin Only)

**POST** `/api/products`

**Headers:**
```
Authorization: Bearer ADMIN_TOKEN
Content-Type: application/json
```

**Body:**
```json
{
  "name": "Smart Watch Series 5",
  "description": "Advanced fitness tracking and health monitoring",
  "price": 399.99,
  "category": "Electronics",
  "subcategory": "Wearables",
  "images": ["https://example.com/image1.jpg"],
  "stock": 30,
  "brand": "TechGear",
  "featured": true,
  "discount": {
    "percentage": 15,
    "startDate": "2025-12-26",
    "endDate": "2026-01-26"
  },
  "specifications": {
    "Battery Life": "48 hours",
    "Water Resistance": "50m"
  },
  "tags": ["smartwatch", "fitness", "health"]
}
```

**Expected Response (201):**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "name": "Smart Watch Series 5",
    ...
  },
  "message": "Product created successfully"
}
```

---

### Update Product (Admin Only)

**PUT** `/api/products/:id`

**Headers:**
```
Authorization: Bearer ADMIN_TOKEN
Content-Type: application/json
```

**Body:** (partial update supported)
```json
{
  "price": 349.99,
  "stock": 25,
  "discount": {
    "percentage": 20,
    "startDate": "2025-12-26",
    "endDate": "2026-01-26"
  }
}
```

**Expected Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "price": 349.99,
    "stock": 25,
    ...
  },
  "message": "Product updated successfully"
}
```

---

### Delete Product (Admin Only)

**DELETE** `/api/products/:id`

**Headers:**
```
Authorization: Bearer ADMIN_TOKEN
```

**Expected Response (200):**
```json
{
  "success": true,
  "message": "Product deleted successfully"
}
```

---

## 3. Orders

### Get User Orders

**GET** `/api/orders`

**Headers:**
```
Authorization: Bearer USER_TOKEN
```

**Query Parameters:**
- `page` (optional): Page number, default 1
- `limit` (optional): Items per page, default 10

**Example:**
```
GET /api/orders?page=1&limit=10
```

**Expected Response (200):**
```json
{
  "success": true,
  "data": {
    "orders": [
      {
        "_id": "...",
        "user": {
          "_id": "...",
          "name": "John Doe",
          "email": "john@example.com"
        },
        "items": [
          {
            "product": "...",
            "name": "Wireless Headphones",
            "price": 299.99,
            "quantity": 1,
            "image": "..."
          }
        ],
        "shippingAddress": {
          "street": "123 Main St",
          "city": "New York",
          "state": "NY",
          "zipCode": "10001",
          "country": "USA"
        },
        "paymentMethod": "card",
        "paymentStatus": "paid",
        "orderStatus": "processing",
        "subtotal": 299.99,
        "tax": 29.99,
        "shippingCost": 0,
        "totalAmount": 329.98,
        "createdAt": "2025-12-26T..."
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 5,
      "pages": 1
    }
  }
}
```

---

### Create Order

**POST** `/api/orders`

**Headers:**
```
Authorization: Bearer USER_TOKEN
Content-Type: application/json
```

**Body:**
```json
{
  "items": [
    {
      "productId": "6765a3b2c1d4e5f6a7b8c9d0",
      "quantity": 2
    },
    {
      "productId": "6765a3b2c1d4e5f6a7b8c9d1",
      "quantity": 1
    }
  ],
  "shippingAddress": {
    "street": "123 Main Street",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001",
    "country": "USA"
  },
  "paymentMethod": "card"
}
```

**Expected Response (201):**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "user": "...",
    "items": [...],
    "shippingAddress": {...},
    "paymentMethod": "card",
    "paymentStatus": "pending",
    "orderStatus": "pending",
    "subtotal": 599.97,
    "tax": 59.99,
    "shippingCost": 0,
    "totalAmount": 659.96,
    "createdAt": "2025-12-26T..."
  },
  "message": "Order created successfully"
}
```

**Note:** 
- Tax is calculated at 10% of subtotal
- Shipping is FREE for orders over $100
- Product stock is automatically reduced

---

## 4. Error Responses

### Validation Error (400)
```json
{
  "success": false,
  "error": "Please provide all required fields"
}
```

### Unauthorized (401)
```json
{
  "success": false,
  "error": "Unauthorized"
}
```

### Forbidden (403)
```json
{
  "success": false,
  "error": "Admin access required"
}
```

### Not Found (404)
```json
{
  "success": false,
  "error": "Product not found"
}
```

### Server Error (500)
```json
{
  "success": false,
  "error": "Internal server error"
}
```

---

## 5. cURL Examples

### Register
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"password123"}'
```

### Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'
```

### Get Products
```bash
curl http://localhost:3000/api/products?page=1&limit=10
```

### Get Single Product
```bash
curl http://localhost:3000/api/products/PRODUCT_ID
```

### Create Product (Admin)
```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ADMIN_TOKEN" \
  -d '{
    "name":"Product Name",
    "description":"Description",
    "price":99.99,
    "category":"Electronics",
    "images":["url"],
    "stock":50
  }'
```

### Create Order
```bash
curl -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer USER_TOKEN" \
  -d '{
    "items":[{"productId":"PRODUCT_ID","quantity":1}],
    "shippingAddress":{
      "street":"123 Main St",
      "city":"New York",
      "state":"NY",
      "zipCode":"10001",
      "country":"USA"
    },
    "paymentMethod":"card"
  }'
```

---

## 6. Testing Workflow

### 1. Register & Login
1. Register a new user
2. Login to get token
3. Save token for next requests

### 2. Browse Products
1. Get all products
2. Filter by category
3. Search for products
4. Get single product details

### 3. Create Order
1. Add items with product IDs
2. Provide shipping address
3. Select payment method
4. Submit order

### 4. Admin Tasks (requires admin token)
1. Create new products
2. Update product details
3. Delete products
4. View all orders

---

## 7. Notes

- **Token Format:** Always use `Bearer TOKEN` in Authorization header
- **Product IDs:** Use actual MongoDB ObjectIds from your database
- **Timestamps:** ISO 8601 format (YYYY-MM-DDTHH:mm:ss.sssZ)
- **Prices:** Always in USD with 2 decimal places
- **Pagination:** Starts at page 1 (not 0)
- **Cache:** Responses may include `"cached": true` if from Redis

---

## 8. Tips

1. **Save responses:** Keep tokens and IDs for subsequent requests
2. **Use variables:** Store base URL and tokens as variables
3. **Check status:** Always verify HTTP status codes
4. **Read errors:** Error messages provide useful debugging info
5. **Test edge cases:** Try invalid data, missing fields, etc.

---

**Happy Testing! 🧪**
