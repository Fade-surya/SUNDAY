# Sunday - Ecommerce Website

## Overview
Sunday is a full-featured ecommerce website for a small reselling business. It includes a public storefront for customers and a secure admin dashboard for managing products, orders, and admin users.

## Tech Stack
- **Frontend**: React + TypeScript + Vite
- **Backend**: Express.js + TypeScript
- **Database**: PostgreSQL with Drizzle ORM
- **Styling**: Tailwind CSS + shadcn/ui components
- **State Management**: Zustand (cart), TanStack Query (server state)
- **Authentication**: JWT tokens for admin auth

## Project Structure
```
client/
├── src/
│   ├── components/     # Reusable UI components
│   ├── pages/         # Route pages
│   │   ├── admin/     # Admin dashboard pages
│   │   └── ...        # Public pages
│   ├── lib/           # Utilities and stores
│   └── hooks/         # Custom hooks
server/
├── routes.ts          # API endpoints
├── storage.ts         # Database operations
├── db.ts              # Database connection
└── index.ts           # Server entry point
shared/
└── schema.ts          # Database schema & types
```

## Key Features

### Public Storefront
- Homepage with featured products and categories
- Product listing with filtering and sorting
- Product detail pages with image gallery
- Shopping cart with checkout flow
- Instagram section in footer

### Admin Dashboard
- Secure login (email: assooryamsu80@gmail.com)
- Product management (CRUD)
- Order management and status updates
- Admin user management (primary admin can create/delete other admins)

## Database Schema
- **products**: id, name, description, price, originalPrice, images, categoryId, rating, reviewCount, stock, featured
- **categories**: id, name, slug, icon
- **admins**: id, email, password, name, isPrimary
- **orders**: id, customerName, customerEmail, customerPhone, shippingAddress, items, subtotal, shipping, total, status

## Environment Variables
- `DATABASE_URL`: PostgreSQL connection string
- `ADMIN_PASSWORD`: Password for primary admin (assooryamsu80@gmail.com)
- `SESSION_SECRET`: JWT signing secret

## API Endpoints

### Public
- `GET /api/products` - List all products
- `GET /api/products/:id` - Get single product
- `GET /api/categories` - List all categories
- `POST /api/orders` - Create an order

### Admin (requires auth)
- `POST /api/admin/login` - Admin login
- `GET /api/admin/orders` - List all orders
- `PATCH /api/admin/orders/:id` - Update order status
- `POST /api/admin/products` - Create product
- `PUT /api/admin/products/:id` - Update product
- `DELETE /api/admin/products/:id` - Delete product
- `GET /api/admin/admins` - List all admins
- `POST /api/admin/admins` - Create admin (primary only)
- `DELETE /api/admin/admins/:id` - Delete admin (primary only)

## Color Theme
- Primary: Orange (#f97316) - warm, inviting for ecommerce
- Uses Inter font for clean, modern typography
- Dark mode support

## Running the App
The app runs on port 5000 with both frontend and backend served together.
