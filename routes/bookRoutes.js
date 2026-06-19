// routes/bookRoutes.js — All RESTful Book API Routes

const express = require('express');
const router = express.Router();
const Book = require('../models/Book');

// ─────────────────────────────────────────────
//  GET /api/books — Retrieve all books
// ─────────────────────────────────────────────
router.get('/', async (req, res, next) => {
  try {
    const { genre, inStock, search, sort } = req.query;

    // Build query filter
    const filter = {};
    if (genre) filter.genre = genre;
    if (inStock !== undefined) filter.inStock = inStock === 'true';
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { author: { $regex: search, $options: 'i' } },
      ];
    }

    // Build sort option
    let sortOption = { createdAt: -1 }; // default: newest first
    if (sort === 'price_asc') sortOption = { price: 1 };
    if (sort === 'price_desc') sortOption = { price: -1 };
    if (sort === 'title') sortOption = { title: 1 };

    const books = await Book.find(filter).sort(sortOption);

    res.status(200).json({
      success: true,
      count: books.length,
      data: books,
    });
  } catch (error) {
    next(error);
  }
});

// ─────────────────────────────────────────────
//  GET /api/books/:id — Retrieve a single book
// ─────────────────────────────────────────────
router.get('/:id', async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({
        success: false,
        error: 'Not Found',
        message: `No book found with ID: ${req.params.id}`,
      });
    }

    res.status(200).json({
      success: true,
      data: book,
    });
  } catch (error) {
    next(error);
  }
});

// ─────────────────────────────────────────────
//  POST /api/books — Add a new book
// ─────────────────────────────────────────────
router.post('/', async (req, res, next) => {
  try {
    const { title, author, genre, price, publishedDate, inStock } = req.body;

    // Manual required field validation
    const missingFields = [];
    if (!title) missingFields.push('title');
    if (!author) missingFields.push('author');
    if (price === undefined || price === null) missingFields.push('price');

    if (missingFields.length > 0) {
      return res.status(400).json({
        success: false,
        error: 'Bad Request',
        message: `Missing required fields: ${missingFields.join(', ')}`,
      });
    }

    const book = await Book.create({
      title,
      author,
      genre,
      price,
      publishedDate,
      inStock,
    });

    res.status(201).json({
      success: true,
      message: 'Book added successfully',
      data: book,
    });
  } catch (error) {
    next(error);
  }
});

// ─────────────────────────────────────────────
//  PUT /api/books/:id — Update a book by ID
// ─────────────────────────────────────────────
router.put('/:id', async (req, res, next) => {
  try {
    const { title, author, price } = req.body;

    // Validate that if required fields are being cleared, reject
    if (title === '' || author === '' || price === null) {
      return res.status(400).json({
        success: false,
        error: 'Bad Request',
        message: 'Required fields (title, author, price) cannot be empty',
      });
    }

    const book = await Book.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      {
        new: true,          // return the updated document
        runValidators: true, // run schema validators on update
      }
    );

    if (!book) {
      return res.status(404).json({
        success: false,
        error: 'Not Found',
        message: `No book found with ID: ${req.params.id}`,
      });
    }

    res.status(200).json({
      success: true,
      message: 'Book updated successfully',
      data: book,
    });
  } catch (error) {
    next(error);
  }
});

// ─────────────────────────────────────────────
//  DELETE /api/books/:id — Delete a book by ID
// ─────────────────────────────────────────────
router.delete('/:id', async (req, res, next) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);

    if (!book) {
      return res.status(404).json({
        success: false,
        error: 'Not Found',
        message: `No book found with ID: ${req.params.id}`,
      });
    }

    res.status(200).json({
      success: true,
      message: 'Book deleted successfully',
      data: {
        id: req.params.id,
        title: book.title,
      },
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
