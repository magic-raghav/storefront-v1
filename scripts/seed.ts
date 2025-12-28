// Sample data seeder script
// Run with: npx ts-node scripts/seed.ts

import connectDB from '@/lib/mongodb';
import User from '@/models/User';
import Product from '@/models/Product';

async function seed() {
  try {
    await connectDB();
    console.log('📦 Starting database seeding...\n');

    // Create admin user
    const adminExists = await User.findOne({ email: 'admin@shophub.com' });
    if (!adminExists) {
      const admin = await User.create({
        name: 'Admin User',
        email: 'admin@shophub.com',
        password: 'admin123',
        role: 'admin',
      });
      console.log('✅ Admin user created:', admin.email);
    } else {
      console.log('ℹ️  Admin user already exists');
    }

    // Create test customer
    const customerExists = await User.findOne({ email: 'customer@test.com' });
    if (!customerExists) {
      const customer = await User.create({
        name: 'Test Customer',
        email: 'customer@test.com',
        password: 'customer123',
        role: 'customer',
      });
      console.log('✅ Test customer created:', customer.email);
    } else {
      console.log('ℹ️  Test customer already exists');
    }

    // Sample products
    const sampleProducts = [
      {
        name: 'Wireless Headphones Pro',
        description: 'Premium noise-cancelling wireless headphones with 30-hour battery life',
        price: 299.99,
        category: 'Electronics',
        subcategory: 'Audio',
        images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e'],
        stock: 50,
        brand: 'AudioTech',
        featured: true,
        tags: ['wireless', 'headphones', 'noise-cancelling'],
        specifications: {
          'Battery Life': '30 hours',
          'Connectivity': 'Bluetooth 5.0',
          'Weight': '250g',
        },
      },
      {
        name: 'Smart Watch Series 5',
        description: 'Advanced fitness tracking and health monitoring smartwatch',
        price: 399.99,
        category: 'Electronics',
        subcategory: 'Wearables',
        images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30'],
        stock: 30,
        brand: 'TechGear',
        featured: true,
        discount: {
          percentage: 15,
          startDate: new Date(),
          endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        },
        tags: ['smartwatch', 'fitness', 'health'],
      },
      {
        name: 'Portable Bluetooth Speaker',
        description: 'Waterproof portable speaker with 360-degree sound',
        price: 79.99,
        category: 'Electronics',
        subcategory: 'Audio',
        images: ['https://images.unsplash.com/photo-1608043152269-423dbba4e7e1'],
        stock: 100,
        brand: 'SoundWave',
        tags: ['speaker', 'bluetooth', 'waterproof'],
      },
      {
        name: 'Laptop Backpack Pro',
        description: 'Water-resistant laptop backpack with USB charging port',
        price: 59.99,
        category: 'Accessories',
        subcategory: 'Bags',
        images: ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62'],
        stock: 75,
        brand: 'TravelGear',
        tags: ['backpack', 'laptop', 'travel'],
      },
      {
        name: 'Wireless Charging Pad',
        description: 'Fast wireless charging pad for smartphones and earbuds',
        price: 29.99,
        category: 'Electronics',
        subcategory: 'Accessories',
        images: ['https://images.unsplash.com/photo-1591290619762-2d0c26b42b80'],
        stock: 150,
        brand: 'ChargeTech',
        featured: true,
        tags: ['wireless-charging', 'fast-charge'],
      },
      {
        name: 'Professional Camera Kit',
        description: 'Complete photography kit with camera, lenses, and accessories',
        price: 1299.99,
        category: 'Electronics',
        subcategory: 'Cameras',
        images: ['https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f'],
        stock: 15,
        brand: 'PhotoPro',
        tags: ['camera', 'photography', 'professional'],
        specifications: {
          'Megapixels': '24MP',
          'Lens': '18-55mm',
          'Video': '4K 60fps',
        },
      },
      {
        name: 'Gaming Mouse RGB',
        description: 'High-precision gaming mouse with customizable RGB lighting',
        price: 69.99,
        category: 'Electronics',
        subcategory: 'Gaming',
        images: ['https://images.unsplash.com/photo-1527814050087-3793815479db'],
        stock: 80,
        brand: 'GameGear',
        discount: {
          percentage: 20,
          startDate: new Date(),
          endDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
        },
        tags: ['gaming', 'mouse', 'rgb'],
      },
      {
        name: 'USB-C Hub Adapter',
        description: '7-in-1 USB-C hub with HDMI, USB 3.0, and SD card reader',
        price: 39.99,
        category: 'Electronics',
        subcategory: 'Accessories',
        images: ['https://images.unsplash.com/photo-1625948515291-69613efd103f'],
        stock: 200,
        brand: 'ConnectPro',
        tags: ['usb-c', 'hub', 'adapter'],
      },
    ];

    // Insert products
    const productCount = await Product.countDocuments();
    if (productCount === 0) {
      await Product.insertMany(sampleProducts);
      console.log(`\n✅ ${sampleProducts.length} sample products created`);
    } else {
      console.log(`\nℹ️  Database already has ${productCount} products`);
    }

    console.log('\n🎉 Database seeding completed!\n');
    console.log('Login Credentials:');
    console.log('Admin: admin@shophub.com / admin123');
    console.log('Customer: customer@test.com / customer123\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error);
    process.exit(1);
  }
}

seed();
