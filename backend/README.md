# MOM Pharmacy Backend API

A Node.js + Express backend for a premium medicine e-commerce website with PostgreSQL database.

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- PostgreSQL database
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the backend directory with your database credentials:
```env
PORT=5000
DB_NAME=mom pharmacy
DB_USER=postgres
DB_PASSWORD=anu829
DB_HOST=localhost
JWT_SECRET=your_secret_key
```

**Important:** Change `JWT_SECRET` to a strong, random secret key for production.

3. Make sure PostgreSQL is running and the database exists.

4. Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

The server will start on `http://localhost:5000`

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login and get JWT token

### Medicines (Public)
- `GET /api/medicines` - Get all medicines
- `GET /api/medicines/:id` - Get medicine by ID

### Medicines (Admin Only)
- `POST /api/medicines` - Create new medicine
- `PUT /api/medicines/:id` - Update medicine
- `DELETE /api/medicines/:id` - Delete medicine

### Cart (Authenticated)
- `POST /api/cart/add` - Add item to cart
- `GET /api/cart` - Get user's cart
- `PUT /api/cart/update` - Update cart item quantity
- `DELETE /api/cart/remove/:id` - Remove item from cart

## 🔐 Authentication

All protected routes require a JWT token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

## 📊 Database Models

- **User**: id, name, email, password (hashed), role (user/admin)
- **Medicine**: id, name, brand, category, description, price, prescriptionRequired, isPremium
- **Cart**: id, userId
- **CartItem**: id, cartId, medicineId, quantity

## 🛠️ Tech Stack

- Node.js
- Express.js
- PostgreSQL
- Sequelize ORM
- JWT Authentication
- bcrypt
- dotenv
- cors

