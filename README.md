# productstore-api

REST API for **ProductStore**, a full-stack mini marketplace built as part of the *Desarrollo de Aplicaciones Web Avanzado* course at TECSUP (Week 15).

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Runtime | Node.js 20 |
| Framework | Express.js |
| ORM | Sequelize |
| Database | MySQL 9 (Railway) |
| Auth | JWT + bcryptjs (HttpOnly cookies) |

## 📁 Project Structure

```
src/
├── app.js               # Express app — CORS, middlewares, routes
├── server.js            # Entry point — DB sync + server start
├── config/
│   └── database.js      # Sequelize connection (env vars)
├── models/
│   ├── User.js          # users table — id, nombre, email, password, rol
│   ├── Category.js      # categories table
│   └── Product.js       # products table — with categoryId, imageUrl
├── controllers/
│   ├── auth.controller.js    # register, login, logout, me
│   └── product.controller.js # CRUD products
├── middleware/
│   └── auth.middleware.js    # verifyToken, requireRole
└── routes/
    ├── auth.js          # /api/auth/*
    ├── products.js      # /api/products/*
    └── categories.js    # /api/categories
```

## 🔗 API Endpoints

### Auth
| Method | Route | Access | Description |
|--------|-------|--------|-------------|
| POST | `/api/auth/register` | Public | Create account |
| POST | `/api/auth/login` | Public | Login → sets HttpOnly cookie |
| POST | `/api/auth/logout` | Public | Clear cookie |
| GET | `/api/auth/me` | Authenticated | Current user info |

### Products
| Method | Route | Access | Description |
|--------|-------|--------|-------------|
| GET | `/api/products` | Public | List all products (filter: `?categoryId=`) |
| GET | `/api/products/:id` | Public | Get product by ID |
| POST | `/api/products` | **ADMIN only** | Create product |
| PUT | `/api/products/:id` | **ADMIN only** | Update product |
| DELETE | `/api/products/:id` | **ADMIN only** | Delete product |

### Categories
| Method | Route | Access | Description |
|--------|-------|--------|-------------|
| GET | `/api/categories` | Public | List all categories |

## 🚀 Local Setup

```bash
# 1. Clone the repo
git clone https://github.com/perez-gerardo/productstore-api.git
cd productstore-api

# 2. Install dependencies
npm install

# 3. Configure environment
cp .env.example .env
# Fill in your MySQL credentials

# 4. Start dev server
npm run dev
```

## ⚙️ Environment Variables

Create a `.env` file based on the following:

```env
DB_HOST=your-mysql-host
DB_PORT=3306
DB_NAME=railway
DB_USER=root
DB_PASSWORD=your-password
PORT=3001
JWT_SECRET=your-jwt-secret
FRONTEND_URL=http://localhost:3000
```

> **Never commit `.env` to version control.**

## 🔐 Roles & Access Matrix

| Role | `/` | `/products/:id` | `/admin` |
|------|-----|-----------------|---------|
| Public | ✅ | ✅ | ❌ |
| CUSTOMER | ✅ | ✅ | ❌ |
| ADMIN | ✅ | ✅ | ✅ |

## 🚢 Deployment

Deployed on **Render** — Node.js Web Service.  
Database hosted on **Railway** (MySQL 9).

## 👤 Author

**Gerardo Perez Antonio**  
5th Cycle — Diseño y Desarrollo de Software · TECSUP  
[LinkedIn](https://linkedin.com/in/gerardo-perezz) · [GitHub](https://github.com/perez-gerardo)
