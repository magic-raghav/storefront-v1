# ShopHub - Full-Stack E-Commerce Application

## 📋 Project Overview

**ShopHub** is a modern, production-ready e-commerce application built with **Next.js 15** as a full-stack solution. It leverages cutting-edge technologies including MongoDB for data persistence, Redis for caching, and implements all essential e-commerce features.

### 🎯 Key Features

- ✅ **Full-Stack Next.js** - Server-side rendering, API routes, and React Server Components
- ✅ **MongoDB Database** - Scalable NoSQL database with Mongoose ODM
- ✅ **Redis Caching** - High-performance caching layer for products and data
- ✅ **JWT Authentication** - Secure user authentication and authorization
- ✅ **Product Management** - Complete CRUD operations with filtering and search
- ✅ **Shopping Cart** - Persistent cart using Zustand state management
- ✅ **Order System** - Full order processing with status tracking
- ✅ **Review System** - Product reviews and ratings
- ✅ **Admin Panel** - Role-based access control for administrators
- ✅ **Responsive Design** - Mobile-first UI with Tailwind CSS
- ✅ **TypeScript** - End-to-end type safety

---

## 🏗️ Architecture & Tech Stack

### Frontend
- **Next.js 15** - React framework with App Router
- **React 19** - Latest React features
- **TypeScript** - Type-safe code
- **Tailwind CSS 4** - Utility-first CSS framework
- **Zustand** - Lightweight state management
- **React Hot Toast** - Beautiful notifications

### Backend (Next.js API Routes)
- **Next.js API Routes** - Serverless API endpoints
- **MongoDB + Mongoose** - Database and ODM
- **Redis (ioredis)** - Caching layer
- **JWT** - JSON Web Tokens for auth
- **bcryptjs** - Password hashing

### Database Schema
- **Users** - Authentication & profiles
- **Products** - Product catalog with images, pricing, inventory
- **Orders** - Order management with items and shipping
- **Reviews** - Product reviews and ratings

---

## 📁 Project Structure

```
ecommerce-fullstack/
├── app/                          # Next.js App Router
│   ├── api/                     # API Routes
│   │   ├── auth/               # Authentication endpoints
│   │   │   ├── login/          # POST /api/auth/login
│   │   │   └── register/       # POST /api/auth/register
│   │   ├── products/           # Product endpoints
│   │   │   ├── [id]/          # GET/PUT/DELETE /api/products/:id
│   │   │   └── route.ts        # GET/POST /api/products
│   │   └── orders/             # Order endpoints
│   │       └── route.ts        # GET/POST /api/orders
│   ├── layout.tsx              # Root layout with Header/Footer
│   ├── page.tsx                # Homepage
│   └── globals.css             # Global styles
│
├── components/                  # Reusable React components
│   ├── Header.tsx              # Navigation header with cart
│   ├── Footer.tsx              # Footer component
│   └── ProductCard.tsx         # Product display card
│
├── lib/                         # Core utilities
│   ├── mongodb.ts              # MongoDB connection with caching
│   ├── redis.ts                # Redis client & cache utilities
│   └── auth.ts                 # JWT utilities & middleware
│
├── models/                      # Mongoose schemas
│   ├── User.ts                 # User model with auth
│   ├── Product.ts              # Product model with indexes
│   ├── Order.ts                # Order model with items
│   └── Review.ts               # Review model
│
├── store/                       # Zustand state management
│   ├── auth.ts                 # Authentication state
│   └── cart.ts                 # Shopping cart state
│
├── types/                       # TypeScript definitions
│   └── index.ts                # Shared type definitions
│
├── utils/                       # Helper functions
├── public/                      # Static assets
├── .env.local                  # Environment variables
├── next.config.ts              # Next.js configuration
├── tailwind.config.ts          # Tailwind configuration
├── tsconfig.json               # TypeScript configuration
└── package.json                # Dependencies

```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 20.12.2 or higher
- **MongoDB** (local or Atlas)
- **Redis** (optional but recommended)
- **npm** or **yarn**

### Installation Steps

1. **Navigate to the project**
   ```bash
   cd /c/Professional/ecommerce-fullstack
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   
   The `.env.local` file is already created with:
   ```env
   MONGODB_URI=mongodb://localhost:27017/ecommerce-db
   REDIS_URL=redis://localhost:6379
   JWT_SECRET=your-super-secret-jwt-key-change-in-production-12345
   NODE_ENV=development
   NEXT_PUBLIC_API_URL=http://localhost:3000
   ```

   **Important**: Change JWT_SECRET in production!

4. **Start MongoDB**
   ```bash
   # If using local MongoDB
   mongod
   
   # Or use MongoDB Atlas (update MONGODB_URI in .env.local)
   ```

5. **Start Redis (Optional)**
   ```bash
   # If Redis is installed locally
   redis-server
   
   # Or use Redis Cloud (update REDIS_URL in .env.local)
   ```

6. **Run the development server**
   ```bash
   npm run dev
   ```

7. **Open your browser**
   ```
   http://localhost:3000
   ```

---

## 📚 API Documentation

### Authentication APIs

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}

Response:
{
  "success": true,
  "data": {
    "user": { "_id", "name", "email", "role" },
    "token": "jwt_token"
  },
  "message": "Registration successful"
}
```

#### Login User
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

Response:
{
  "success": true,
  "data": {
    "user": { "_id", "name", "email", "role", "avatar" },
    "token": "jwt_token"
  },
  "message": "Login successful"
}
```

### Product APIs

#### Get All Products
```http
GET /api/products?page=1&limit=12&category=Electronics&search=laptop

Query Parameters:
- page: Page number (default: 1)
- limit: Items per page (default: 12)
- category: Filter by category
- search: Search in name, description, tags
- minPrice: Minimum price filter
- maxPrice: Maximum price filter
- featured: Get featured products (true/false)
- sort: Sort order (-createdAt, price, -price)

Response:
{
  "success": true,
  "data": {
    "products": [...],
    "pagination": {
      "page": 1,
      "limit": 12,
      "total": 100,
      "pages": 9
    }
  },
  "cached": false
}
```

#### Get Single Product
```http
GET /api/products/:id

Response:
{
  "success": true,
  "data": { product object },
  "cached": false
}
```

#### Create Product (Admin Only)
```http
POST /api/products
Authorization: Bearer {admin_token}
Content-Type: application/json

{
  "name": "Product Name",
  "description": "Product description",
  "price": 99.99,
  "category": "Electronics",
  "images": ["url1", "url2"],
  "stock": 50,
  "brand": "BrandName",
  "tags": ["tag1", "tag2"]
}
```

#### Update Product (Admin Only)
```http
PUT /api/products/:id
Authorization: Bearer {admin_token}
```

#### Delete Product (Admin Only)
```http
DELETE /api/products/:id
Authorization: Bearer {admin_token}
```

### Order APIs

#### Get User Orders
```http
GET /api/orders?page=1&limit=10
Authorization: Bearer {user_token}

Response:
{
  "success": true,
  "data": {
    "orders": [...],
    "pagination": { ... }
  }
}
```

#### Create Order
```http
POST /api/orders
Authorization: Bearer {user_token}
Content-Type: application/json

{
  "items": [
    {
      "productId": "product_id",
      "quantity": 2
    }
  ],
  "shippingAddress": {
    "street": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001",
    "country": "USA"
  },
  "paymentMethod": "card"
}

Response:
{
  "success": true,
  "data": { order object },
  "message": "Order created successfully"
}
```

---

## 🔧 Key Features Explained

### 1. MongoDB Connection with Caching
**File**: `lib/mongodb.ts`

- Global connection caching prevents multiple connections in development
- Reuses existing connections for better performance
- Handles connection errors gracefully

### 2. Redis Caching Strategy
**File**: `lib/redis.ts`

**Cache Keys:**
- `products:*` - Product listings with filters
- `product:{id}` - Individual products

**TTL (Time To Live):**
- Product listings: 5 minutes (300s)
- Individual products: 10 minutes (600s)

**Cache Invalidation:**
- Cleared on product create/update/delete
- Pattern-based clearing for efficiency

### 3. JWT Authentication
**File**: `lib/auth.ts`

**Features:**
- Token generation with 7-day expiration
- Token verification middleware
- Role-based access control (customer/admin)
- Request authentication helpers

**Usage:**
```typescript
// In API routes
const user = requireAuth(request);  // Get authenticated user
const admin = requireAdmin(request); // Require admin role
```

### 4. Shopping Cart (Zustand)
**File**: `store/cart.ts`

**Features:**
- Persistent cart (localStorage)
- Add/remove/update items
- Calculate totals with discounts
- Item count tracking

**Usage:**
```typescript
const { items, addItem, getTotal } = useCartStore();
addItem(product, quantity);
```

### 5. State Management
**Files**: `store/auth.ts`, `store/cart.ts`

**Auth Store:**
- Login/logout
- User state persistence
- Token management

**Cart Store:**
- Cart items management
- Automatic totals calculation
- Discount handling

---

## 🎨 UI Components

### Header Component
- Responsive navigation
- Cart badge with item count
- User authentication links
- Mobile-friendly menu

### ProductCard Component
- Product image with hover effect
- Discount badges
- Stock availability
- Rating display
- Responsive grid layout

### Footer Component
- Company information
- Quick links
- Social media icons
- Newsletter signup (placeholder)

---

## 🔐 Security Features

1. **Password Hashing** - bcryptjs with salt rounds
2. **JWT Tokens** - Secure authentication
3. **Role-Based Access** - Admin/Customer separation
4. **Input Validation** - Schema validation with Mongoose
5. **SQL Injection Prevention** - MongoDB parameterized queries
6. **XSS Protection** - React automatic escaping

---

## 🚀 Performance Optimizations

1. **Redis Caching** - Reduces database queries
2. **Connection Pooling** - MongoDB connection reuse
3. **Server Components** - Reduced client-side JavaScript
4. **Image Optimization** - Next.js Image component
5. **Code Splitting** - Automatic by Next.js
6. **API Route Optimization** - Efficient queries with indexes

---

## 📦 Database Indexes

### Product Collection
```javascript
- { name: 'text', description: 'text', tags: 'text' }  // Full-text search
- { category: 1, subcategory: 1 }                      // Category filtering
- { price: 1 }                                          // Price sorting
- { featured: 1 }                                       // Featured products
```

### Order Collection
```javascript
- { user: 1, createdAt: -1 }   // User orders sorted by date
- { orderStatus: 1 }            // Order status filtering
- { paymentStatus: 1 }          // Payment status filtering
```

### Review Collection
```javascript
- { product: 1, user: 1 }       // Unique constraint - one review per user per product
```

---

## 🛠️ Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint

# Type checking
npx tsc --noEmit
```

---

## 🌐 Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard
# Update MongoDB and Redis URLs for production
```

### Environment Variables for Production
- `MONGODB_URI` - MongoDB Atlas connection string
- `REDIS_URL` - Redis Cloud connection string
- `JWT_SECRET` - Strong secret key (generate new!)
- `NODE_ENV=production`

---

## 📈 Future Enhancements

- [ ] Payment gateway integration (Stripe/PayPal)
- [ ] Email notifications
- [ ] Product search with Elasticsearch
- [ ] Admin dashboard UI
- [ ] Customer reviews with images
- [ ] Wishlist functionality
- [ ] Order tracking
- [ ] Multi-currency support
- [ ] Product recommendations
- [ ] Analytics dashboard

---

## 🐛 Troubleshooting

### MongoDB Connection Issues
```bash
# Check if MongoDB is running
mongod --version

# Start MongoDB
mongod

# Check connection string in .env.local
```

### Redis Connection Issues
```bash
# Check if Redis is running
redis-cli ping

# Start Redis
redis-server

# App will work without Redis (caching disabled)
```

### Port Already in Use
```bash
# Kill process on port 3000
npx kill-port 3000

# Or use different port
npm run dev -- -p 3001
```

---

## 📝 License

This project is open source and available for educational purposes.

---

## 👥 Author

Built with ❤️ using Next.js, MongoDB, and Redis

**Tech Stack:**
- Next.js 15
- React 19
- TypeScript
- MongoDB
- Redis
- Tailwind CSS
- Zustand

---

## 🎓 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [MongoDB Documentation](https://docs.mongodb.com)
- [Redis Documentation](https://redis.io/docs)
- [Mongoose Guide](https://mongoosejs.com/docs/guide.html)
- [Zustand Guide](https://github.com/pmndrs/zustand)

---

**Happy Coding! 🚀**
