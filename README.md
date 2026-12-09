# Grocery Inventory Management System

A full-stack **Grocery Inventory Management System** where customers browse grocery products, prices, and live stock quantities, and admins manage inventory with full CRUD operations.

## Tech Stack

- **Backend**: Node.js, Express.js, MongoDB (Mongoose), JWT (`jsonwebtoken`), `bcryptjs`, `cors`, `dotenv`
- **Frontend**: React 18 (Vite), React Router (`react-router-dom`), Axios, plain responsive CSS
- **Deployment**: MongoDB Atlas, Render (Backend), Vercel (Frontend)

---

## Project Structure

```text
.
├── backend/                # Express + Mongoose REST API
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── Grocery.postman_collection.json
│   └── server.js
└── frontend/               # React (Vite) SPA
    ├── src/
    │   ├── components/
    │   ├── context/
    │   ├── pages/
    │   └── services/
    └── vercel.json
```

---

## User Roles

- **Customer (`customer`)**: Can register, log in, browse products, search by name, filter by category, and view stock badges (`In stock`, `Low stock`, `Out of stock`).
- **Admin (`admin`)**: Has all customer permissions plus full CRUD access on products via the Admin Dashboard (`/admin`).

---

## API Endpoints

| Method | Endpoint | Access | Purpose |
| --- | --- | --- | --- |
| `GET` | `/` | Public | Health check (`"Grocery Inventory API is running"`) |
| `POST` | `/api/auth/register` | Public | Register a user (`customer` or `admin`) |
| `POST` | `/api/auth/login` | Public | Authenticate user and return JWT + user info |
| `GET` | `/api/products` | Logged-in | List products (supports `?search=` and `?category=`) |
| `GET` | `/api/products/:id` | Logged-in | Get a single product by ID |
| `POST` | `/api/products` | Admin only | Create a new product |
| `PUT` | `/api/products/:id` | Admin only | Update an existing product |
| `DELETE` | `/api/products/:id` | Admin only | Delete a product |

---

## Local Setup

### 1. Backend (`/backend`)
```bash
cd backend
npm install
cp .env.example .env   # On Windows PowerShell: copy .env.example .env
npm run dev
```

### 2. Frontend (`/frontend`)
```bash
cd frontend
npm install
cp .env.example .env   # On Windows PowerShell: copy .env.example .env
npm run dev
```

---

## Environment Variables

### Backend (`backend/.env`)
| Variable | Description | Example |
| --- | --- | --- |
| `PORT` | Server port (Render sets this automatically) | `5000` |
| `MONGO_URI` | MongoDB local or Atlas connection string | `mongodb+srv://...` |
| `JWT_SECRET` | Secret key for signing JWTs | `your_strong_secret` |
| `JWT_EXPIRES_IN` | JWT expiration duration | `1d` |
| `CLIENT_URL` | Optional deployed frontend origin for CORS (defaults to allow all if unset) | `https://your-app.vercel.app` |

### Frontend (`frontend/.env`)
| Variable | Description | Example |
| --- | --- | --- |
| `VITE_API_URL` | Base URL of the backend API | `http://localhost:5000` |
