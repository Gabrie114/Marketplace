# Marketplace - Fullstack Web Application

Aplikasi web marketplace fullstack modern dengan arsitektur terpisah antara backend dan frontend.

## Tech Stack

### Backend
- **Runtime:** Node.js + Express.js
- **Database:** PostgreSQL
- **ORM:** Prisma
- **Auth:** JWT (JSON Web Token)
- **Validation:** Zod
- **Upload:** Multer (local storage)

### Frontend
- **Framework:** React 18 (Vite)
- **Styling:** Tailwind CSS
- **State Management:** Zustand
- **Routing:** React Router v6
- **HTTP Client:** Axios
- **Icons:** Lucide React
- **Notifications:** React Hot Toast

## Fitur

### Role & Authentication
- 3 Role: Admin, Seller, User
- Register & Login dengan JWT
- Middleware proteksi berdasarkan role

### Admin
- Dashboard statistik
- CRUD Users (semua role)
- CRUD Produk (semua produk)
- Kelola semua transaksi

### Seller
- Dashboard pendapatan & statistik
- CRUD Produk sendiri
- Upload gambar produk
- Kelola pesanan masuk

### User (Pembeli)
- Browse produk (search, filter kategori, pagination)
- Detail produk
- Keranjang belanja (Cart)
- Checkout
- Riwayat transaksi

## Struktur Folder

```
Marketplace/
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.js
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js
│   │   ├── controllers/
│   │   │   ├── auth.controller.js
│   │   │   ├── cart.controller.js
│   │   │   ├── dashboard.controller.js
│   │   │   ├── order.controller.js
│   │   │   ├── product.controller.js
│   │   │   └── user.controller.js
│   │   ├── middleware/
│   │   │   ├── auth.middleware.js
│   │   │   └── upload.middleware.js
│   │   ├── routes/
│   │   │   ├── auth.routes.js
│   │   │   ├── cart.routes.js
│   │   │   ├── dashboard.routes.js
│   │   │   ├── order.routes.js
│   │   │   ├── product.routes.js
│   │   │   └── user.routes.js
│   │   ├── services/
│   │   │   ├── auth.service.js
│   │   │   ├── cart.service.js
│   │   │   ├── dashboard.service.js
│   │   │   ├── order.service.js
│   │   │   ├── product.service.js
│   │   │   └── user.service.js
│   │   ├── validators/
│   │   │   ├── auth.validator.js
│   │   │   └── product.validator.js
│   │   └── index.js
│   ├── uploads/
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── lib/
│   │   ├── pages/
│   │   │   ├── admin/
│   │   │   └── seller/
│   │   ├── stores/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
└── README.md
```

## Cara Menjalankan

### Prasyarat
- Node.js v18+
- PostgreSQL
- npm atau yarn

### 1. Setup Backend

```bash
cd backend

# Install dependencies
npm install

# Setup environment variables
cp .env.example .env
# Edit .env sesuai konfigurasi database anda

# Generate Prisma client
npx prisma generate

# Jalankan migration
npx prisma migrate dev --name init

# Seed database (data demo)
npm run prisma:seed

# Jalankan server
npm run dev
```

Backend akan berjalan di `http://localhost:5000`

### 2. Setup Frontend

```bash
cd frontend

# Install dependencies
npm install

# Jalankan development server
npm run dev
```

Frontend akan berjalan di `http://localhost:3000`

## Akun Demo

| Role   | Email                    | Password  |
|--------|--------------------------|-----------|
| Admin  | admin@marketplace.com    | admin123  |
| Seller | seller@marketplace.com   | seller123 |
| User   | user@marketplace.com     | user123   |

## API Endpoints

### Auth
- `POST /api/auth/register` - Register
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user

### Users (Admin only)
- `GET /api/users` - List users
- `GET /api/users/:id` - Get user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Products
- `GET /api/products` - List products (public)
- `GET /api/products/categories` - Get categories (public)
- `GET /api/products/:id` - Get product detail (public)
- `POST /api/products` - Create product (Seller/Admin)
- `PUT /api/products/:id` - Update product (Seller/Admin)
- `DELETE /api/products/:id` - Delete product (Seller/Admin)

### Cart (User only)
- `GET /api/cart` - Get cart
- `POST /api/cart` - Add to cart
- `PUT /api/cart/:productId` - Update cart item
- `DELETE /api/cart/:productId` - Remove item
- `DELETE /api/cart` - Clear cart

### Orders
- `POST /api/orders` - Create order (User)
- `GET /api/orders/my-orders` - User's orders
- `GET /api/orders/seller` - Seller's orders
- `GET /api/orders` - All orders (Admin)
- `PUT /api/orders/:id/status` - Update status (Admin/Seller)

### Dashboard
- `GET /api/dashboard/admin` - Admin stats
- `GET /api/dashboard/seller` - Seller stats

## Environment Variables

### Backend (.env)
```env
DATABASE_URL="postgresql://username:password@localhost:5432/marketplace_db"
JWT_SECRET="your-super-secret-jwt-key"
JWT_EXPIRES_IN="7d"
PORT=5000
UPLOAD_DIR="uploads"
```

### Frontend (.env - opsional)
```env
VITE_API_URL=http://localhost:5000/api
```
