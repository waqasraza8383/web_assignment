const express    = require('express');
const mongoose   = require('mongoose');
const bodyParser = require('body-parser');
const dotenv     = require('dotenv');

const requestLogger          = require('./middleware/logger');
const { notFound, errorHandler } = require('./middleware/errorHandler');
const bookRoutes             = require('./routes/books');

// Load environment variables
dotenv.config();

const app  = express();
const PORT = process.env.PORT || 5000;

// ─────────────────────────────────────────────────────────────
// Built-in Middleware
// ─────────────────────────────────────────────────────────────
app.use(express.json());                         // Parse JSON bodies
app.use(bodyParser.urlencoded({ extended: true })); // Parse URL-encoded bodies

// ─────────────────────────────────────────────────────────────
// Custom Request Logger Middleware
// ─────────────────────────────────────────────────────────────
app.use(requestLogger);

// ─────────────────────────────────────────────────────────────
// API Routes
// ─────────────────────────────────────────────────────────────
app.use('/api/books', bookRoutes);

// Root route — health check
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to the Online Bookstore Management API',
    version: '1.0.0',
    endpoints: {
      getAllBooks:    'GET    /api/books',
      searchBooks:   'GET    /api/books?author=xyz&genre=abc',
      getBookById:   'GET    /api/books/:id',
      addBook:       'POST   /api/books',
      updateBook:    'PUT    /api/books/:id',
      deleteBook:    'DELETE /api/books/:id',
    },
  });
});

// ─────────────────────────────────────────────────────────────
// Global Error Handling Middleware (must be LAST)
// ─────────────────────────────────────────────────────────────
app.use(notFound);
app.use(errorHandler);

// ─────────────────────────────────────────────────────────────
// MongoDB Connection & Server Start
// ─────────────────────────────────────────────────────────────
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ Connected to MongoDB successfully');
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
      console.log(`📚 Bookstore API ready at http://localhost:${PORT}/api/books`);
    });
  })
  .catch((err) => {
    console.error('❌ MongoDB connection failed:', err.message);
    process.exit(1);
  });
