# GitHub Copilot Agent Instructions - ShopHub E-Commerce Project

## Project Context

This is a **full-stack e-commerce application** built with Next.js 15, MongoDB, and Redis. The agent should understand the complete architecture and help with development, debugging, and feature additions.

---

## Project Structure Overview

```
ecommerce-fullstack/
├── app/              # Next.js App Router with API routes
├── components/       # React UI components
├── lib/             # Core utilities (DB, Redis, Auth)
├── models/          # Mongoose database models
├── store/           # Zustand state management
├── types/           # TypeScript type definitions
└── utils/           # Helper functions
```

---

## Core Technologies & Patterns

### 1. Next.js 15 App Router
- **Server Components** by default
- **API Routes** in `app/api/`
- **Client Components** marked with `'use client'`
- **Server Actions** for mutations (if needed)

### 2. Database Layer (MongoDB + Mongoose)
- Connection file: `lib/mongodb.ts`
- Models directory: `models/`
- Always use `await connectDB()` before database operations
- Models are cached: `mongoose.models.ModelName || mongoose.model()`

### 3. Caching Layer (Redis)
- Redis client: `lib/redis.ts`
- Cache utilities: `cache.get()`, `cache.set()`, `cache.del()`, `cache.clearPattern()`
- Use caching for frequently accessed data (products, categories)
- Invalidate cache on data mutations

### 4. Authentication (JWT)
- Auth utilities: `lib/auth.ts`
- Middleware: `requireAuth()`, `requireAdmin()`
- Token format: `Authorization: Bearer {token}`
- User roles: `customer`, `admin`

### 5. State Management (Zustand)
- Auth state: `store/auth.ts`
- Cart state: `store/cart.ts`
- Persisted in localStorage
- Use hooks: `useAuthStore()`, `useCartStore()`

---

## Agent Guidelines

### When Adding New Features

1. **API Routes**
   - Place in appropriate directory under `app/api/`
   - Use proper HTTP methods (GET, POST, PUT, DELETE)
   - Include error handling with try-catch
   - Return consistent response format:
     ```typescript
     { success: boolean, data?: any, message?: string, error?: string }
     ```
   - Add authentication when required
   - Implement caching for read operations

2. **Database Models**
   - Create in `models/` directory
   - Use TypeScript interfaces
   - Add indexes for frequently queried fields
   - Include validation and default values
   - Export: `mongoose.models.ModelName || mongoose.model()`

3. **UI Components**
   - Place in `components/` directory
   - Use TypeScript with proper prop types
   - Mark with `'use client'` if using hooks/state
   - Follow Tailwind CSS patterns
   - Make responsive (mobile-first)

4. **State Management**
   - Add to existing stores or create new in `store/`
   - Use Zustand persist middleware for persistence
   - Keep state minimal and normalized

### Code Style & Conventions

```typescript
// API Route Template
import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Model from '@/models/Model';
import { requireAuth } from '@/lib/auth';

export async function GET(request: NextRequest) {
  try {
    const user = requireAuth(request); // If auth needed
    await connectDB();
    
    const data = await Model.find().lean();
    
    return NextResponse.json({
      success: true,
      data,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
```

```typescript
// Component Template
'use client';

import { ComponentProps } from '@/types';

export default function Component({ prop }: ComponentProps) {
  return (
    <div className="container mx-auto px-4">
      {/* Component content */}
    </div>
  );
}
```

```typescript
// Model Template
import mongoose, { Document, Schema } from 'mongoose';

export interface IModel extends Document {
  field: string;
  createdAt: Date;
  updatedAt: Date;
}

const ModelSchema = new Schema<IModel>(
  {
    field: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.models.Model || mongoose.model<IModel>('Model', ModelSchema);
```

### Security Best Practices

1. **Never** commit sensitive data in code
2. **Always** validate user input
3. **Use** authentication middleware for protected routes
4. **Hash** passwords with bcrypt
5. **Sanitize** database queries
6. **Implement** rate limiting for public APIs
7. **Set** proper CORS headers

### Performance Best Practices

1. **Use** Redis caching for frequent reads
2. **Add** database indexes for query optimization
3. **Implement** pagination for large datasets
4. **Use** `.lean()` for read-only queries
5. **Optimize** images with Next.js Image component
6. **Minimize** client-side JavaScript
7. **Leverage** Server Components when possible

---

## Common Tasks

### Adding a New API Endpoint

1. Create file in `app/api/[resource]/route.ts`
2. Import necessary utilities (`connectDB`, `requireAuth`, etc.)
3. Implement HTTP methods
4. Add error handling
5. Consider caching strategy
6. Test with proper authentication

### Creating a New Database Model

1. Define TypeScript interface
2. Create Mongoose schema with validation
3. Add indexes for performance
4. Export with caching pattern
5. Update type definitions in `types/index.ts`

### Adding a New UI Page

1. Create file in `app/[route]/page.tsx`
2. Import necessary components
3. Fetch data (client or server side)
4. Implement responsive layout
5. Add loading and error states

### Implementing New Feature with Caching

```typescript
// 1. Check cache first
const cacheKey = `resource:${id}`;
const cached = await cache.get(cacheKey);
if (cached) {
  return NextResponse.json({ success: true, data: cached, cached: true });
}

// 2. Fetch from database
const data = await Model.findById(id).lean();

// 3. Cache the result
await cache.set(cacheKey, data, 600); // 10 minutes

// 4. On update/delete, clear cache
await cache.del(cacheKey);
await cache.clearPattern('resources:*'); // Clear list caches
```

---

## Debugging Guidelines

### MongoDB Issues
- Check `.env.local` for `MONGODB_URI`
- Verify MongoDB is running: `mongod --version`
- Check connection in console: "✅ MongoDB Connected Successfully"
- Use Mongoose debug mode: `mongoose.set('debug', true)`

### Redis Issues
- Check `.env.local` for `REDIS_URL`
- Verify Redis is running: `redis-cli ping`
- Check connection in console: "✅ Redis Connected Successfully"
- App works without Redis (caching disabled)

### Authentication Issues
- Verify JWT_SECRET is set
- Check token format: `Bearer {token}`
- Validate token expiration
- Check user role for admin routes

### API Issues
- Check request method matches route handler
- Verify authentication headers
- Validate request body structure
- Check database connection
- Review error messages in console

---

## Testing Checklist

Before committing code:

- [ ] TypeScript compiles without errors
- [ ] ESLint passes
- [ ] API routes return consistent response format
- [ ] Authentication works correctly
- [ ] Database operations are optimized
- [ ] Caching is implemented where appropriate
- [ ] Error handling is comprehensive
- [ ] UI is responsive on mobile
- [ ] No sensitive data in code
- [ ] Environment variables are documented

---

## API Testing Examples

```bash
# Register User
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"password123"}'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'

# Get Products
curl http://localhost:3000/api/products?page=1&limit=10

# Get Single Product
curl http://localhost:3000/api/products/{product_id}

# Create Product (Admin)
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {admin_token}" \
  -d '{"name":"Product","description":"Description","price":99.99,"category":"Electronics","images":["url"],"stock":10}'

# Create Order
curl -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {user_token}" \
  -d '{"items":[{"productId":"id","quantity":1}],"shippingAddress":{...},"paymentMethod":"card"}'
```

---

## Environment Variables Reference

```env
# Database
MONGODB_URI=mongodb://localhost:27017/ecommerce-db

# Redis Cache
REDIS_URL=redis://localhost:6379

# Authentication
JWT_SECRET=your-super-secret-jwt-key-change-in-production-12345

# App Config
NODE_ENV=development
NEXT_PUBLIC_API_URL=http://localhost:3000
```

---

## File Naming Conventions

- **Components**: PascalCase (e.g., `ProductCard.tsx`)
- **API Routes**: lowercase with `route.ts` (e.g., `app/api/products/route.ts`)
- **Models**: PascalCase (e.g., `User.ts`, `Product.ts`)
- **Utilities**: camelCase (e.g., `mongodb.ts`, `redis.ts`)
- **Types**: lowercase (e.g., `types/index.ts`)
- **Stores**: camelCase (e.g., `auth.ts`, `cart.ts`)

---

## Next Steps for Development

### Immediate Enhancements
1. Add product image upload functionality
2. Implement search with filters on frontend
3. Create admin dashboard pages
4. Add order status update API
5. Implement product reviews UI

### Medium-term Features
1. Payment gateway integration (Stripe)
2. Email notifications
3. Password reset functionality
4. User profile management
5. Wishlist feature

### Advanced Features
1. Real-time order tracking
2. Product recommendations
3. Analytics dashboard
4. Multi-vendor support
5. Internationalization (i18n)

---

## Git Commit Conventions

```bash
# Format: type(scope): message

feat(api): add product search endpoint
fix(auth): resolve token expiration issue
docs(readme): update installation steps
style(ui): improve mobile responsiveness
refactor(db): optimize product queries
test(api): add authentication tests
chore(deps): update dependencies
```

---

## Useful Commands

```bash
# Development
npm run dev              # Start dev server
npm run build            # Build for production
npm run start            # Start production server
npm run lint             # Run ESLint

# Database
mongod                   # Start MongoDB
mongo                    # MongoDB shell
mongosh                  # MongoDB Shell (new)

# Redis
redis-server             # Start Redis
redis-cli                # Redis CLI
redis-cli ping           # Test Redis connection

# Testing
npx kill-port 3000       # Kill process on port 3000
curl -X GET http://localhost:3000/api/products  # Test API

# Type Checking
npx tsc --noEmit         # Check TypeScript errors
```

---

## Agent Behavior Instructions

1. **Always** provide complete, working code
2. **Explain** complex implementations
3. **Follow** existing patterns and conventions
4. **Suggest** optimizations when appropriate
5. **Ask** clarifying questions when requirements are unclear
6. **Provide** error handling in all code
7. **Include** TypeScript types
8. **Consider** security implications
9. **Think** about performance
10. **Test** suggestions mentally before providing

---

**This document should guide the AI agent in understanding and contributing to the ShopHub e-commerce project effectively.**
