const express = require('express');
const router = express.Router();
const Book = require('../models/Book');

// ─────────────────────────────────────────────────────────────
// GET /api/books
// Get all books with optional search (author, genre) and pagination
// ─────────────────────────────────────────────────────────────
router.get('/', async (req, res, next) => {
  try {
    const { author, genre, page = 1, limit = 10 } = req.query;

    // Build dynamic query object for search
    const query = {};
    if (author) query.author = { $regex: author, $options: 'i' }; // case-insensitive
    if (genre)  query.genre  = { $regex: genre,  $options: 'i' };

    // Pagination
    const pageNum  = parseInt(page,  10);
    const limitNum = parseInt(limit, 10);
    const skip     = (pageNum - 1) * limitNum;

    const totalBooks = await Book.countDocuments(query);
    const books      = await Book.find(query).skip(skip).limit(limitNum).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      total: totalBooks,
      page: pageNum,
      totalPages: Math.ceil(totalBooks / limitNum),
      count: books.length,
      data: books,
    });
  } catch (err) {
    next(err);
  }
});

// ─────────────────────────────────────────────────────────────
// GET /api/books/:id
// Get a single book by ID
// ─────────────────────────────────────────────────────────────
router.get('/:id', async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: `Book with ID ${req.params.id} not found`,
      });
    }

    res.status(200).json({
      success: true,
      data: book,
    });
  } catch (err) {
    next(err);
  }
});

// ─────────────────────────────────────────────────────────────
// POST /api/books
// Add a new book
// ─────────────────────────────────────────────────────────────
router.post('/', async (req, res, next) => {
  try {
    const { title, author, genre, price, publishedDate, inStock } = req.body;

    // Manual validation for required fields
    if (!title || !author || price === undefined || price === null) {
      return res.status(400).json({
        success: false,
        message: 'title, author, and price are required fields',
      });
    }

    const book = await Book.create({ title, author, genre, price, publishedDate, inStock });

    res.status(201).json({
      success: true,
      message: 'Book added successfully',
      data: book,
    });
  } catch (err) {
    next(err);
  }
});

// ─────────────────────────────────────────────────────────────
// PUT /api/books/:id
// Update an existing book by ID
// ─────────────────────────────────────────────────────────────
router.put('/:id', async (req, res, next) => {
  try {
    const { title, author, price } = req.body;

    // Validate required fields if provided
    if (title === '' || author === '' || price === '') {
      return res.status(400).json({
        success: false,
        message: 'title, author, and price cannot be empty',
      });
    }

    const book = await Book.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,          // return updated document
        runValidators: true, // run schema validators on update
      }
    );

    if (!book) {
      return res.status(404).json({
        success: false,
        message: `Book with ID ${req.params.id} not found`,
      });
    }

    res.status(200).json({
      success: true,
      message: 'Book updated successfully',
      data: book,
    });
  } catch (err) {
    next(err);
  }
});

// ─────────────────────────────────────────────────────────────
// DELETE /api/books/:id
// Delete a book by ID
// ─────────────────────────────────────────────────────────────
router.delete('/:id', async (req, res, next) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: `Book with ID ${req.params.id} not found`,
      });
    }

    res.status(200).json({
      success: true,
      message: 'Book deleted successfully',
      data: book,
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
