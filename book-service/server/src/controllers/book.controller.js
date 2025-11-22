const bookService = require('../services/book.service');

class BookController {

    // --- CRUD endpoints ---

    // GET /api/books
    async getAllBooks(req, res) {
        try {
            const books = await bookService.getAllBooks(req.query);
            res.status(200).json(books);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    // GET /api/books/:id
    async getBookById(req, res) {
        try {
            const book = await bookService.getBookById(req.params.id);
            res.status(200).json(book);
        } catch (error) {
            if (error.message.includes('not found')) {
                return res.status(404).json({ message: error.message });
            }
            res.status(500).json({ message: error.message });
        }
    }

    // POST /api/books
    async createBook(req, res) {
        try {
            const book = await bookService.createBook(req.body);
            res.status(201).json(book);
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    }

    // PUT /api/books/:id
    async updateBook(req, res) {
        try {
            const book = await bookService.updateBook(req.params.id, req.body);
            if (!book) {
                return res.status(404).json({ message: 'Book not found' });
            }
            res.status(200).json(book);
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    }

    // DELETE /api/books/:id
    async deleteBook(req, res) {
        try {
            const book = await bookService.deleteBook(req.params.id);
            if (!book) {
                return res.status(404).json({ message: 'Book not found' });
            }
            res.status(204).send();
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    // --- Business logic endpoints ---

    // PATCH /api/books/:id/publish
    async publishBook(req, res) {
        try {
            const book = await bookService.publishBook(req.params.id);
            res.status(200).json(book);
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    }

    // POST /api/books/:id/reviews
    async addReview(req, res) {
        try {
            const book = await bookService.addReview(req.params.id, req.body);
            res.status(201).json(book);
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    }
}

module.exports = new BookController();