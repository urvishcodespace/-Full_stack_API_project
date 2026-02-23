# StepStyle – Luxury Footwear Experience 👟

A premium, modern, highly animated, full-stack Footwear E-Commerce Website with complete order management and payment integration.

## 🚀 Tech Stack

- **Frontend**: React (Vite), Tailwind CSS v4, Framer Motion, GSAP, Axios, React Hot Toast, Lucide React.
- **Backend**: Node.js, Express.js (MVC Pattern), JWT, bcrypt, Multer, Express Validator.
- **Database**: MongoDB (via Mongoose).
- **Payment**: Razorpay Integration (Complete).

## 📁 Folder Structure

```text
├── backend/
│   ├── config/         # Database connection
│   ├── controllers/    # Route controllers (Auth, Products, Orders)
│   ├── middleware/     # Auth, Admin, Error, Upload middlewares
│   ├── models/         # Mongoose models (User, Product, Order)
│   ├── routes/         # Express routes
│   └── index.js        # Entry point
├── frontend/
│   ├── src/
│   │   ├── components/ # Reusable UI pieces (Hero, Navbar, Cart, etc.)
│   │   ├── context/    # Auth & Cart State Management
│   │   ├── pages/      # Full pages (Home, Shop, Product Details, Admin)
│   │   ├── services/   # API service (Axios)
│   │   └── App.jsx     # Main Router & Layout
```

## 🛠️ Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)
- Razorpay Account (for payment integration)

### 1. Backend Setup
```bash
cd backend
npm install

# Create .env file with the following variables:
# PORT=5000
# NODE_ENV=development
# MONGODB_URI=mongodb://localhost:27017/stepstyle
# JWT_SECRET=your_jwt_secret_key_here
# RAZORPAY_KEY_ID=your_razorpay_key_id
# RAZORPAY_KEY_SECRET=your_razorpay_key_secret

npm run seed  # Seed initial data (Admin: admin@stepstyle.com / password123)
npm run dev
```

### 2. Frontend Setup
```bash
cd frontend
npm install

# Create .env file with the following variables:
# VITE_API_URL=http://localhost:5000/api
# VITE_RAZORPAY_KEY_ID=your_razorpay_key_id

npm run dev
```

### 3. Environment Variables

**Backend (.env in backend folder):**
```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/stepstyle
JWT_SECRET=your_jwt_secret_key_here
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

**Frontend (.env in frontend folder):**
```
VITE_API_URL=http://localhost:5000/api
VITE_RAZORPAY_KEY_ID=your_razorpay_key_id
```

## 🔥 Features

### User Features
- **Highly Animated Landing Page**: Scroll-triggered GSAP/Framer Motion animations.
- **Premium Shop**: Advanced filtering, search (debounce), and pagination.
- **Advanced Cart**: Slide-in drawer with real-time updates.
- **Secure Checkout**: Complete order placement with address validation.
- **Payment Integration**: Razorpay payment gateway integration.
- **Order Tracking**: View all orders in user profile.
- **Luxury Theme**: Dark mode, glassmorphism, and custom cursor.
- **Full Auth**: JWT-based registration/login with role-based access.

### Admin Features
- **Dashboard**: Real-time analytics with sales, orders, and product statistics.
- **Product Management**: Create, edit, delete products with full CRUD operations.
- **Order Management**: View all orders, update delivery status, view order details.
- **User Management**: View user information (extendable).

## 📋 API Endpoints

### Auth
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Products
- `GET /api/products` - Get all products (with filters)
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product (admin only)
- `PUT /api/products/:id` - Update product (admin only)
- `DELETE /api/products/:id` - Delete product (admin only)

### Orders
- `POST /api/orders` - Create order (protected)
- `POST /api/orders/razorpay` - Create Razorpay order (protected)
- `GET /api/orders/myorders` - Get user's orders (protected)
- `GET /api/orders/:id` - Get order by ID (protected)
- `PUT /api/orders/:id/pay` - Update order payment status (protected)
- `GET /api/orders` - Get all orders (admin only)
- `PUT /api/orders/:id/deliver` - Mark order as delivered (admin only)

---
Built with ❤️ by StepStyle Team.
