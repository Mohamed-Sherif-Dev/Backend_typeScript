🛒 NexaCommerce API

Full-Featured E-Commerce Backend (Node.js + TypeScript + MongoDB)

A scalable and secure E-Commerce REST API built with Node.js, TypeScript, Express, and MongoDB, supporting authentication, products, cart,
orders, admin management, and payment-ready architecture.
🚀 Features
🔐 Authentication & Authorization
User Registration & Login
OTP Verification
JWT Authentication (Access & Refresh Tokens)
Role-based access control (User / Admin)
Protected Routes Middleware
📦 Products
Create / Update / Delete Products (Admin)
Get All Products
Get Single Product
Product Search & Filtering
Featured & New Arrivals support
Ready for Cloudinary image integration
🛒 Cart System
Add product to cart
Update cart item quantity
Remove item from cart
Clear cart
Get user cart
Auto calculate total price
One cart per user
📑 Orders
Create order from cart
Cash on Delivery support
Automatic cart clearing after order creation
User order history
Order lifecycle management:
pending → paid → processing → shipped → delivered
Admin order management (view & update status)
👑 Admin Dashboard APIs
Get all users
Get all orders
Update order status
Secure admin-only routes
💳 Payment (Ready Architecture)
Cash on Delivery implemented
Stripe payment flow prepared (backend-ready)
Secure payment validation handled on backend only
🧱 Tech Stack
Node.js
TypeScript
Express.js
MongoDB & Mongoose
JWT Authentication
Stripe (Payment Ready)
Postman (API Testing)

📁 Project Structure
src/
├── modules/
│   ├── auth/
│   ├── products/
│   ├── cart/
│   ├── orders/
│   └── categories/
├── database/
├── middlewares/
├── utils/
├── app.ts
└── server.ts


🔗 API Endpoints Overview
🔐 Auth
POST /api/auth/register
POST /api/auth/login
POST /api/auth/verify-otp
POST /api/auth/refresh-token
POST /api/auth/logout

📦 Products
GET    /api/products
GET    /api/products/:id
POST   /api/products        (Admin)
PUT    /api/products/:id    (Admin)
DELETE /api/products/:id    (Admin)
GET    /api/products/search

🛒 Cart
POST   /api/cart
GET    /api/cart
PUT    /api/cart
DELETE /api/cart/item/:id
DELETE /api/cart/clear

📑 Orders
POST   /api/orders
GET    /api/orders/my-orders
GET    /api/admin/orders          (Admin)
PUT    /api/admin/orders/:id      (Admin)

🧾 Order Status Flo
wpending → paid → processing → shipped → delivered

▶️ Run Locally
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
npm start
📌 Future Enhancements

Stripe full payment integration

Order invoices (PDF)

Product reviews & ratings

Wishlist system

Pagination & advanced filtering

Admin dashboard UI (Next.js)

👨‍💻 Author

NexaCommerce API
Built as a real-world backend project following best practices for scalable e-commerce systems.

⭐ If you like this project

Don’t forget to star ⭐ the repository and share it!
