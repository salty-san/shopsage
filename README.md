# 🛍️ ShopSage — Full-Stack E-Commerce Application

A production-ready e-commerce web application built with Next.js, MongoDB, and JWT authentication. Features a complete shopping experience from product browsing to order placement, plus an admin panel for inventory management.

## ✨ Features

### Customer Side
- Browse products with search and category filters
- Product detail pages with add-to-cart functionality
- Persistent cart with quantity management
- User registration and login (JWT + httpOnly cookies)
- Order placement and order history

### Admin Side
- Secure admin panel (role-based access)
- Add new products with image, price, stock, category
- Delete products
- View all inventory

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 14, React 18, Tailwind CSS |
| Backend | Next.js API Routes (Node.js) |
| Database | MongoDB with Mongoose ODM |
| Auth | JWT (jsonwebtoken) + bcryptjs |
| Styling | Tailwind CSS + Google Fonts |

## 📁 Project Structure

```
shopsage/
├── pages/
│   ├── api/
│   │   ├── auth/         # login, signup, logout
│   │   ├── products/     # CRUD for products
│   │   └── orders/       # place & view orders
│   ├── index.js          # Home page
│   ├── products.js       # Product listing with filters
│   ├── cart.js           # Cart & checkout
│   ├── orders.js         # Order history
│   ├── login.js          # Auth pages
│   ├── signup.js
│   └── admin.js          # Admin panel
├── components/
│   ├── Navbar.js
│   └── ProductCard.js
├── models/
│   ├── User.js           # Mongoose schemas
│   ├── Product.js
│   └── Order.js
├── lib/
│   ├── db.js             # MongoDB connection
│   └── auth.js           # JWT helpers
└── styles/
    └── globals.css
```

## ⚙️ Setup & Run

### Prerequisites
- Node.js v16+
- MongoDB (local or MongoDB Atlas)

### 1. Clone the repo
```bash
git clone https://github.com/salty-san/shopsage.git
cd shopsage
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set up environment variables
```bash
cp .env.example .env.local
```
Edit `.env.local`:
```
MONGODB_URI=mongodb://localhost:27017/shopsage
JWT_SECRET=your_secret_key_here
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

### 4. Run the development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 🔌 API Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/auth/signup` | Register user | Public |
| POST | `/api/auth/login` | Login user | Public |
| POST | `/api/auth/logout` | Logout | Public |
| GET | `/api/products` | Get all products | Public |
| POST | `/api/products` | Add product | Admin |
| GET | `/api/products/:id` | Get single product | Public |
| DELETE | `/api/products/:id` | Delete product | Admin |
| GET | `/api/orders` | Get user orders | User |
| POST | `/api/orders` | Place order | User |

## 🔒 Auth Flow

1. User signs up → password hashed with bcrypt → JWT stored in httpOnly cookie
2. Protected routes read JWT from cookie on server side
3. Admin routes verify `isAdmin` flag in JWT payload

## 👩‍💻 Author

**Sanya Gupta** — [GitHub](https://github.com/salty-san) · [LinkedIn](https://linkedin.com/in/sanya-gupta-549158355)

---

⭐ Star this repo if you found it helpful!
