const bookDAO = require('../DAO/book.dao');

class BookService {

    // --- CRUD ---

    async getAllBooks(filter = {}) {
        if (filter.publishedOnly === 'true') {
            return bookDAO.getAllPublishedBooks();
        }
        return bookDAO.getAllBooks();
    }

    async getBookById(id) {
        const book = await bookDAO.getBookById(id);
        if (!book) {
            throw new Error('Book not found');
        }
        return book;
    }

    async createBook(bookData) {
        if (!bookData.title || !bookData.author) {
            throw new Error('Title and Author are required');
        }
        return bookDAO.createBook(bookData);
    }

    async updateBook(id, bookData) {
        return bookDAO.updateBook(id, bookData);
    }

    async deleteBook(id) {
        return bookDAO.deleteBook(id);
    }


    // --- Business-logic ---

    async publishBook(id) {
        const book = await this.getBookById(id);

        if (book.status === 'published') {
            throw new Error('Book is already published');
        }

        if (!book.isbn) {
            throw new Error('Cannot publish a book without an ISBN');
        }

        return bookDAO.updateBook(id, { status: 'published' });
    }


    async addReview(id, reviewData) {
        if (!reviewData.rating) {
            throw new Error('Rating is required for a review');
        }
        await this.getBookById(id);
        return bookDAO.addReview(id, reviewData);
    }
}

module.exports = new BookService();