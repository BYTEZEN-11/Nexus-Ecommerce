# 🛍️ Modern MERN E-Commerce Platform

<p align="center">
  <img src="https://img.shields.io/badge/React-18.2.0-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/Redux_Toolkit-2.0.1-764ABC?style=for-the-badge&logo=redux&logoColor=white" alt="Redux Toolkit" />
  <img src="https://img.shields.io/badge/Material_UI-5.14-007FFF?style=for-the-badge&logo=mui&logoColor=white" alt="Material UI" />
  <img src="https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
  <img src="https://img.shields.io/badge/JWT-Authentication-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white" alt="JWT" />
</p>

A feature-packed, full-stack E-Commerce web application built using the **MERN Stack** (MongoDB, Express, React, Node.js), powered by **Redux Toolkit** for state management and **Material UI (MUI)** with **Framer Motion** for a responsive, fluid user experience.

---

## 📸 Screenshots

<p align="center">
  <img src="https://github.com/RishiBakshii/mern-ecommerce/blob/main/frontend/src/assets/images/front.png?raw=true" alt="E-Commerce Storefront" width="85%" />
</p>
<p align="center">
  <img src="https://github.com/RishiBakshii/mern-ecommerce/blob/main/frontend/src/assets/images/banner3.jpg?raw=true" alt="Banner Showcase" width="85%" />
</p>

---

## ✨ Features

### 🛒 Customer Storefront
- **Product Discovery**: Browse catalog with multi-criteria filtering (Brand, Category) and price/rating sorting.
- **Product Details**: Image gallery preview, dynamic pricing, real-time stock counters, size/color selections, and customer reviews.
- **Shopping Cart & Checkout**: Add/remove products, adjust quantities, calculate subtotal/shipping/tax, and manage shipping addresses.
- **Personalized Wishlist**: Save favorite items with personalized custom notes for future purchases.
- **Order Management**: Comprehensive order history tracking with detailed order breakdown and statuses.
- **User Profile**: Manage account information, saved addresses, and active orders.

### 🛡️ Admin Control Dashboard
- **Product Management**: Full CRUD capabilities — add new products, update pricing/stock/images, and soft-delete/restore items.
- **Order Processing**: Real-time order monitoring and status updates (`Pending`, `Dispatched`, `Delivered`, `Cancelled`).
- **Inventory Control**: Live tracking of available stock quantities with automated visual low-stock indicators.

### 🔒 Security & Performance
- **Authentication**: JWT-based authentication stored in secure HTTP-only cookies with OTP verification & password reset flows.
- **Protected Routing**: Role-based access control (RBAC) preventing unauthorized access to admin and customer features.
- **Clean Architecture**: Modular feature slices, scalable REST endpoints, and consistent error handling.

---

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 18, Redux Toolkit, Material UI (MUI v5), Framer Motion, React Router v6, React Hook Form, Axios, React-Toastify |
| **Backend** | Node.js, Express.js, Mongoose (ODM), JSON Web Token (JWT), BcryptJS, Cookie-Parser, Nodemailer, Morgan |
| **Database** | MongoDB (Local or MongoDB Atlas) |
| **Styling** | Emotion, Material-UI Emotion Theme System |

---

## 🚀 Quick Start Guide

### Prerequisites
- **Node.js** (v18.0.0 or later)
- **MongoDB** installed and running locally on port `27017` (or a MongoDB Atlas connection string)
- **Git**

---

### 1. Clone the Repository
```bash
git clone https://github.com/NETIZEN-11/mern-ecommerce.git
cd mern-ecommerce
```

---

### 2. Environment Configuration

#### Backend Setup (`backend/.env`)
Create a `.env` file in the `backend/` directory:
```env
PORT=8000
MONGO_URI="mongodb://localhost:27017/mern-ecommerce"
ORIGIN="http://localhost:3000"
EMAIL="your-email@example.com"
PASSWORD="your-email-password"
LOGIN_TOKEN_EXPIRATION="30d"
OTP_EXPIRATION_TIME="120000"
PASSWORD_RESET_TOKEN_EXPIRATION="2m"
COOKIE_EXPIRATION_DAYS="30"
SECRET_KEY="ecommerce_super_secret_jwt_key_12345"
PRODUCTION="false"
```

#### Frontend Setup (`frontend/.env`)
Create a `.env` file in the `frontend/` directory:
```env
REACT_APP_BASE_URL="http://localhost:8000"
```

---

### 3. Install Dependencies

#### Install Backend Dependencies:
```bash
cd backend
npm install
```

#### Install Frontend Dependencies:
```bash
cd ../frontend
npm install
```

---

### 4. Seed Database (Optional)
To populate the database with sample products, categories, brands, reviews, and test accounts:
```bash
cd backend
node seed/seed.js
```

---

### 5. Run the Application

#### Start Backend Server:
```bash
cd backend
npm start
# Server starts at http://localhost:8000
```

#### Start Frontend Client:
```bash
cd frontend
npm start
# Client opens at http://localhost:3000
```

---

## 🔑 Demo Credentials

| Role | Email | Password | Access |
|---|---|---|---|
| **Customer (User)** | `demo@gmail.com` | `helloWorld@123` | Storefront, Cart, Wishlist, Orders, Profile |
| **Administrator** | `admin@gmail.com` | `helloWorld@123` | Admin Dashboard, Product CRUD, Order Status Management |

---

## 📡 REST API Overview

| Method | Endpoint | Description | Access |
|---|---|---|---|
| `POST` | `/auth/signup` | Register new user | Public |
| `POST` | `/auth/login` | Authenticate user & issue cookie | Public |
| `GET` | `/auth/check-auth` | Verify current session token | Protected |
| `GET` | `/products` | Get paginated & filtered products | Public |
| `GET` | `/products/:id` | Get product details by ID | Public |
| `POST` | `/products` | Create a new product | Admin |
| `PATCH` | `/products/:id` | Update product details | Admin |
| `GET` | `/cart/user/:id` | Retrieve user cart items | Customer |
| `POST` | `/cart` | Add item to cart | Customer |
| `GET` | `/orders/user/:id` | Retrieve customer order history | Customer |
| `GET` | `/orders` | Retrieve all platform orders | Admin |
| `PATCH` | `/orders/:id` | Update order dispatch status | Admin |
| `GET` | `/wishlist/user/:id` | Retrieve wishlist items | Customer |
| `GET` | `/reviews/product/:id`| Retrieve reviews for a product | Public |

---

## 📦 Project Structure

```
mern-ecommerce/
├── backend/
│   ├── controllers/      # Request handlers (Auth, Products, Cart, Orders, etc.)
│   ├── database/         # MongoDB connection config
│   ├── middleware/       # JWT token verification
│   ├── models/           # Mongoose schemas & models
│   ├── routes/           # API routes
│   ├── seed/             # Database seeding scripts
│   ├── index.js          # Express application entry point
│   └── package.json
│
├── frontend/
│   ├── public/           # Static assets & HTML template
│   ├── src/
│   │   ├── app/          # Redux Store configuration
│   │   ├── assets/       # Images, banners, animations
│   │   ├── config/       # Axios instance & base URLs
│   │   ├── constants/    # App-wide constants
│   │   ├── features/     # Feature-based components & Redux slices
│   │   │   ├── admin/
│   │   │   ├── auth/
│   │   │   ├── cart/
│   │   │   ├── checkout/
│   │   │   ├── navigation/
│   │   │   ├── order/
│   │   │   ├── products/
│   │   │   ├── review/
│   │   │   ├── user/
│   │   │   └── wishlist/
│   │   ├── hooks/        # Custom React hooks
│   │   ├── pages/        # Route page views
│   │   ├── theme/        # MUI custom theme definitions
│   │   ├── App.js        # Main routing & application component
│   │   └── index.js      # React DOM rendering entry point
│   └── package.json
│
└── README.md
```

---

## 👨‍💻 Author

**Nitesh Singh**
- GitHub: [@NETIZEN-11](https://github.com/NETIZEN-11)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

