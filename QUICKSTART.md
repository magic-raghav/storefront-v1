# 🚀 Quick Start Guide - ShopHub E-Commerce

## Prerequisites Check

Before starting, ensure you have:
- ✅ Node.js 20+ installed
- ✅ MongoDB installed and running
- ✅ Redis installed (optional but recommended)

---

## 1. Start MongoDB

```bash
# Start MongoDB service
mongod

# Or if using Windows:
net start MongoDB
```

Verify it's running:
```bash
mongosh
# Should connect without errors
```

---

## 2. Start Redis (Optional)

```bash
# Start Redis server
redis-server

# Verify it's running
redis-cli ping
# Should return: PONG
```

**Note:** Application works without Redis, but caching will be disabled.

---

## 3. Navigate to Project

```bash
cd /c/Professional/ecommerce-fullstack
```

---

## 4. Install Dependencies (if not done)

```bash
npm install
```

---

## 5. Environment Variables

The `.env.local` file is already created with:

```env
MONGODB_URI=mongodb://localhost:27017/ecommerce-db
REDIS_URL=redis://localhost:6379
JWT_SECRET=your-super-secret-jwt-key-change-in-production-12345
NODE_ENV=development
NEXT_PUBLIC_API_URL=http://localhost:3000
```

**⚠️ Important:** Change `JWT_SECRET` before deploying to production!

---

## 6. Start Development Server

```bash
npm run dev
```

You should see:
```
✓ Starting...
✓ Ready in 2.5s
○ Local:   http://localhost:3000
```

---

## 7. Test the Application

### Open in Browser
Visit: http://localhost:3000

You should see the ShopHub homepage!

### Test API Endpoints

**Register a user:**
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@test.com","password":"password123"}'
```

**Login:**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@test.com","password":"password123"}'
```

**Get Products:**
```bash
curl http://localhost:3000/api/products
```

---

## 8. Seed Sample Data (Optional)

To add sample products and test users:

```bash
# Install ts-node if not installed
npm install -D ts-node

# Run the seed script
npx ts-node scripts/seed.ts
```

This will create:
- 1 Admin user: `admin@shophub.com` / `admin123`
- 1 Test customer: `customer@test.com` / `customer123`
- 8 Sample products

---

## 🎯 What You Can Do Now

### As a Customer
1. Browse products at `/products`
2. View product details
3. Add items to cart
4. Proceed to checkout
5. View order history

### As Admin
1. Create new products
2. Update product information
3. Delete products
4. View all orders
5. Update order status

---

## 📁 Project Structure Quick Reference

```
ecommerce-fullstack/
├── app/
│   ├── api/              # API routes
│   │   ├── auth/        # Authentication
│   │   ├── products/    # Product management
│   │   └── orders/      # Order management
│   ├── layout.tsx       # Root layout
│   └── page.tsx         # Homepage
├── components/          # UI components
├── lib/                 # Core utilities
├── models/              # Database models
├── store/               # State management
├── types/               # TypeScript types
└── .env.local          # Environment variables
```

---

## 🔧 Development Tools

### VS Code Extensions (Recommended)
- ES7+ React/Redux/React-Native snippets
- Tailwind CSS IntelliSense
- MongoDB for VS Code
- Thunder Client (API testing)
- Prettier
- ESLint

### Browser Extensions
- React Developer Tools
- Redux DevTools

---

## 🐛 Common Issues & Solutions

### Port 3000 Already in Use
```bash
# Kill process on port 3000
npx kill-port 3000

# Or use different port
npm run dev -- -p 3001
```

### MongoDB Connection Error
```bash
# Check if MongoDB is running
mongod --version

# Check connection string in .env.local
MONGODB_URI=mongodb://localhost:27017/ecommerce-db
```

### Redis Connection Warning
```bash
# If you see Redis connection errors but want to continue
# The app will work without Redis (caching disabled)

# To fix, start Redis:
redis-server
```

### TypeScript Errors
```bash
# Check for type errors
npx tsc --noEmit

# Usually resolved by restarting dev server
```

---

## 📚 API Documentation

### Authentication

**Register:**
```http
POST /api/auth/register
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Login:**
```http
POST /api/auth/login
{
  "email": "john@example.com",
  "password": "password123"
}
```

### Products

**Get All Products:**
```http
GET /api/products?page=1&limit=12&category=Electronics
```

**Get Single Product:**
```http
GET /api/products/:id
```

**Create Product (Admin):**
```http
POST /api/products
Authorization: Bearer {token}
{
  "name": "Product Name",
  "description": "Description",
  "price": 99.99,
  "category": "Electronics",
  "images": ["url"],
  "stock": 50
}
```

### Orders

**Get Orders:**
```http
GET /api/orders
Authorization: Bearer {token}
```

**Create Order:**
```http
POST /api/orders
Authorization: Bearer {token}
{
  "items": [{"productId": "id", "quantity": 1}],
  "shippingAddress": {...},
  "paymentMethod": "card"
}
```

---

## 🚀 Next Steps

1. **Explore the code** - Check out the project structure
2. **Test APIs** - Use Thunder Client or Postman
3. **Add features** - Refer to DEVELOPMENT_STEPS.md
4. **Read docs** - Check README.md for detailed info
5. **Build UI** - Create product listing and detail pages

---

## 📖 Additional Resources

- **Full Documentation:** `README.md`
- **Development Guide:** `DEVELOPMENT_STEPS.md`
- **Agent Instructions:** `AGENT_INSTRUCTIONS.md`

---

## 🎉 You're All Set!

Your e-commerce application is now running at: **http://localhost:3000**

Start building amazing features! 🛍️

---

**Need Help?**
- Check the documentation files
- Review error messages in terminal
- Ensure MongoDB and Redis are running
- Verify environment variables

Happy Coding! 💻✨
