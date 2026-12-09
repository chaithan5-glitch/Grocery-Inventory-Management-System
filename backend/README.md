# Grocery Inventory Management System — Backend

REST API built with **Node.js**, **Express.js**, **MongoDB (Mongoose)**, **JWT**, and **bcryptjs**.

## Setup & Run

1. Navigate to the backend folder and install dependencies:
   ```bash
   cd backend
   npm install
   ```

2. Create a `.env` file from `.env.example`:
   ```bash
   cp .env.example .env
   ```
   Update `MONGO_URI` (local MongoDB or MongoDB Atlas) and `JWT_SECRET` in `.env`:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/grocery_inventory
   JWT_SECRET=your_super_secret_key
   JWT_EXPIRES_IN=1d
   ```

3. Start the server:
   - Development (auto-reloads with nodemon):
     ```bash
     npm run dev
     ```
   - Production:
     ```bash
     npm start
     ```

## API Endpoints

| Method | Endpoint | Access | Purpose |
| --- | --- | --- | --- |
| GET | `/` | Public | Health check (`"Grocery Inventory API is running"`) |
| POST | `/api/auth/register` | Public | Register a new user (`customer` or `admin`) |
| POST | `/api/auth/login` | Public | Login and receive JWT + user info |
| GET | `/api/products` | Logged-in | List products (`?search=` and `?category=`) |
| GET | `/api/products/:id` | Logged-in | Get a single product by ID |
| POST | `/api/products` | Admin only | Create a new product |
| PUT | `/api/products/:id` | Admin only | Update an existing product |
| DELETE | `/api/products/:id` | Admin only | Delete a product |

## Testing with Postman

1. Import `Grocery.postman_collection.json` into Postman.
2. Run requests in order:
   1. **Health Check** (`GET /`) -> `200 OK`
   2. **Register Admin** -> `201 Created`
   3. **Register Customer** -> `201 Created`
   4. **Login Admin** -> `200 OK` (automatically saves `{{adminToken}}`)
   5. **Login Customer** -> `200 OK` (automatically saves `{{customerToken}}`)
   6. **Create Product (Admin)** -> `201 Created` (automatically saves `{{productId}}`)
   7. **Get All Products (Customer)** -> `200 OK`
   8. **Search & Filter Products (Customer)** -> `200 OK`
   9. **Get One Product (Customer)** -> `200 OK`
   10. **Update Product (Admin)** -> `200 OK`
   11. **Delete Product (Admin)** -> `200 OK`
   12. **Negative Cases** folder:
       - No Token -> `401`
       - Customer Creating Product -> `403`
       - Invalid Product ID -> `400`
       - Duplicate Email -> `409`
       - Missing Fields (Register) -> `400`
       - Missing Fields (Create Product) -> `400`
