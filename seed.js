// seed.js — Populate the database with sample books for testing
// Run: node seed.js

require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Book = require('./models/Book');

const sampleBooks = [
  {
    title: 'Clean Code',
    author: 'Robert C. Martin',
    genre: 'Technology',
    price: 2500,
    publishedDate: new Date('2008-08-01'),
    inStock: true,
  },
  {
    title: 'The Alchemist',
    author: 'Paulo Coelho',
    genre: 'Fiction',
    price: 850,
    publishedDate: new Date('1988-01-01'),
    inStock: true,
  },
  {
    title: 'Sapiens: A Brief History of Humankind',
    author: 'Yuval Noah Harari',
    genre: 'History',
    price: 1800,
    publishedDate: new Date('2011-01-01'),
    inStock: true,
  },
  {
    title: 'Atomic Habits',
    author: 'James Clear',
    genre: 'Self-Help',
    price: 1500,
    publishedDate: new Date('2018-10-16'),
    inStock: true,
  },
  {
    title: 'Introduction to Algorithms',
    author: 'Thomas H. Cormen',
    genre: 'Technology',
    price: 5500,
    publishedDate: new Date('1990-01-01'),
    inStock: false,
  },
  {
    title: 'Harry Potter and the Sorcerer\'s Stone',
    author: 'J.K. Rowling',
    genre: 'Fantasy',
    price: 1200,
    publishedDate: new Date('1997-06-26'),
    inStock: true,
  },
];

const seedDatabase = async () => {
  try {
    await connectDB();

    // Clear existing data
    await Book.deleteMany({});
    console.log('🗑️  Existing books cleared');

    // Insert sample data
    const insertedBooks = await Book.insertMany(sampleBooks);
    console.log(`✅ Successfully seeded ${insertedBooks.length} books`);

    insertedBooks.forEach((book) => {
      console.log(`   📖 ${book.title} — PKR ${book.price}`);
    });

    console.log('\n🎉 Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error.message);
    process.exit(1);
  }
};

seedDatabase();
