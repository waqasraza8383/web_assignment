# 📚 Online Bookstore Management API
### Assignment No. 02 — Department of Computer Science, UET Peshawar

---

## 🗂️ Project Structure

```
bookstore-api/
├── models/
│   └── Book.js              # Mongoose Book schema
├── routes/
│   └── books.js             # All /api/books endpoints
├── middleware/
│   ├── logger.js            # Request logger middleware
│   └── errorHandler.js      # 404 + global error handler
├── .env                     # Environment variables
├── package.json
├── server.js                # Entry point
└── README.md
```

---

## ⚙️ Environment Setup

### 1. Install Node.js & npm
Download from https://nodejs.org (v18+ recommended)

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Edit `.env`:
```env
MONGO_URI=mongodb://localhost:27017/bookstoreDB
PORT=5000
```
For MongoDB Atlas:
```env
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/bookstoreDB
```

### 4. Run the Server
```bash
# Production
npm start

# Development (with nodemon auto-reload)
npm run dev
```

---

## 🗃️ MongoDB Schema — Book

| Field         | Type    | Required | Default |
|---------------|---------|----------|---------|
| title         | String  | ✅ Yes   | —       |
| author        | String  | ✅ Yes   | —       |
| genre         | String  | No       | —       |
| price         | Number  | ✅ Yes   | —       |
| publishedDate | Date    | No       | —       |
| inStock       | Boolean | No       | `true`  |

---

## 🛣️ API Endpoints

| Method | Endpoint             | Description                          |
|--------|----------------------|--------------------------------------|
| GET    | /api/books           | Get all books (supports search + pagination) |
| GET    | /api/books/:id       | Get a single book by ID              |
| POST   | /api/books           | Add a new book                       |
| PUT    | /api/books/:id       | Update a book by ID                  |
| DELETE | /api/books/:id       | Delete a book by ID                  |

### Search & Pagination Query Parameters
```
GET /api/books?author=Orwell&genre=Dystopian&page=1&limit=5
```

---

## 📬 API Examples (Postman / curl)

### GET All Books
```
GET http://localhost:5000/api/books
```

### GET with Search
```
GET http://localhost:5000/api/books?author=Orwell&genre=Dystopian
```

### GET Single Book
```
GET http://localhost:5000/api/books/<id>
```

### POST Add Book
```
POST http://localhost:5000/api/books
Content-Type: application/json

{
  "title": "1984",
  "author": "George Orwell",
  "genre": "Dystopian",
  "price": 12.99,
  "publishedDate": "1949-06-08",
  "inStock": true
}
```

### PUT Update Book
```
PUT http://localhost:5000/api/books/<id>
Content-Type: application/json

{
  "price": 9.99,
  "inStock": false
}
```

### DELETE Book
```
DELETE http://localhost:5000/api/books/<id>
```

---

## 📊 HTTP Status Codes Used

| Code | Meaning       |
|------|---------------|
| 200  | Success       |
| 201  | Created       |
| 400  | Bad Request   |
| 404  | Not Found     |
| 500  | Server Error  |

---

## 🔒 Middleware

- **Request Logger** — Logs every request: `[timestamp] METHOD /route`
- **404 Handler** — Catches undefined routes
- **Global Error Handler** — Catches Mongoose/validation/server errors

---

## 🚀 Deployment (MongoDB Atlas)
1. Create a free cluster at https://cloud.mongodb.com
2. Whitelist your IP and create a DB user
3. Copy the connection string into `.env` as `MONGO_URI`
4. Deploy server to Render / Railway / Vercel (serverless) / Cyclic
