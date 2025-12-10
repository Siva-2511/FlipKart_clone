# 🛒 ClickKart

ClickKart is a demo e‑commerce application built with **React (Vite)** for the frontend and **Express.js** for the backend.  
It showcases product listing, search/filter, cart management, authentication, and product detail pages.

---

## 🚀 Features
- User registration and login with JWT authentication
- Product listing with categories (Electronics, Fashion, Home)
- Search and filter functionality
- Product detail pages with descriptions and images
- Shopping cart with quantity management
- Backend API built 

---

## 📦 Installation

### Backend

cd backend_zip_test
npm install
npm run dev

Backend runs on http://localhost:5000


Frontend

cd frontend
npm install
npm run dev


Frontend runs on http://localhost:5173

🔑 Example Credentials
You can register a new user with the following example:
- Username (Email): abcd@amil.com
- Password: 1234567
Use these credentials to test login and access protected routes.

📡 API Endpoints
Auth
- POST /api/auth/register → Register new user
- POST /api/auth/login → Login and receive JWT
Products
- GET /api/products → Get all products
- GET /api/products/:id → Get product by ID
Cart
- POST /api/cart → Add item to cart
- GET /api/cart → View cart items

🖼 Demo Products
The backend serves demo products such as:
- Smartphone
- Laptop
- Casual T‑Shirt
- Jeans
- Coffee Maker
- Chair
Each product includes title, description, category, price, image, and rating.

⚙️ Tech Stack
- Frontend: React, Vite, React Router
- Backend: Node.js, Express.js
- Database: (Optional) MongoDB / In‑Memory demo
- Auth: JWT

📖 License
This project is for learning and demonstration purposes.

