const express = require('express');
const router = express.Router();
const bookController = require('../controllers/book.controller');

// === CRUD roads ===

// GET /api/books
router.get('/', bookController.getAllBooks);

// POST /api/books
router.post('/', bookController.createBook);

// GET /api/books/:id
router.get('/:id', bookController.getBookById);

// PUT /api/books/:id
router.put('/:id', bookController.updateBook);

// DELETE /api/books/:id
router.delete('/:id', bookController.deleteBook);


// === Business logic roads ===

// POST /api/books/:id/reviews
router.post('/:id/reviews', bookController.addReview);

// PATCH /api/books/:id/publish
router.patch('/:id/publish', bookController.publishBook);

module.exports = router;