const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  // Create Admin
  const adminPassword = await bcrypt.hash('admin123', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@marketplace.com' },
    update: {},
    create: {
      name: 'Admin',
      email: 'admin@marketplace.com',
      password: adminPassword,
      role: 'ADMIN',
    },
  });

  // Create Seller
  const sellerPassword = await bcrypt.hash('seller123', 10);
  const seller = await prisma.user.upsert({
    where: { email: 'seller@marketplace.com' },
    update: {},
    create: {
      name: 'Toko Elektronik',
      email: 'seller@marketplace.com',
      password: sellerPassword,
      role: 'SELLER',
    },
  });

  // Create User
  const userPassword = await bcrypt.hash('user123', 10);
  const user = await prisma.user.upsert({
    where: { email: 'user@marketplace.com' },
    update: {},
    create: {
      name: 'John Doe',
      email: 'user@marketplace.com',
      password: userPassword,
      role: 'USER',
    },
  });

  // Create Products
  const products = await Promise.all([
    prisma.product.create({
      data: {
        name: 'Laptop Gaming ASUS ROG',
        price: 15000000,
        stock: 10,
        description: 'Laptop gaming high-end dengan RTX 4060, RAM 16GB, SSD 512GB',
        category: 'Elektronik',
        sellerId: seller.id,
      },
    }),
    prisma.product.create({
      data: {
        name: 'iPhone 15 Pro Max',
        price: 22000000,
        stock: 25,
        description: 'iPhone terbaru dengan chip A17 Pro, kamera 48MP',
        category: 'Smartphone',
        sellerId: seller.id,
      },
    }),
    prisma.product.create({
      data: {
        name: 'Headphone Sony WH-1000XM5',
        price: 4500000,
        stock: 50,
        description: 'Headphone noise cancelling terbaik di kelasnya',
        category: 'Audio',
        sellerId: seller.id,
      },
    }),
    prisma.product.create({
      data: {
        name: 'Mechanical Keyboard Keychron K8',
        price: 1200000,
        stock: 30,
        description: 'Keyboard mechanical wireless dengan hot-swappable switches',
        category: 'Aksesoris',
        sellerId: seller.id,
      },
    }),
    prisma.product.create({
      data: {
        name: 'Monitor LG UltraWide 34"',
        price: 8500000,
        stock: 15,
        description: 'Monitor ultrawide 34 inch QHD untuk produktivitas dan gaming',
        category: 'Elektronik',
        sellerId: seller.id,
      },
    }),
  ]);

  console.log('Seed data created successfully!');
  console.log({ admin, seller, user, products: products.length });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
