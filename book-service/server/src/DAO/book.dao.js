const Book = require('../models/book.model');

class BookDAO {

    async createBook(bookData) {
        const book = new Book(bookData);
        return await book.save();
    }

    async getAllBooks() {
        return await Book.find();
    }

    async getBookById(id) {
        return await Book.findById(id);
    }

    async updateBook(id, bookData) {
        return await Book.findByIdAndUpdate(id, bookData, { new: true, runValidators: true });
    }

    async deleteBook(id) {
        return await Book.findByIdAndDelete(id);
    }


    // --- Business logic ---

    async getAllPublishedBooks() {
        return await Book.find({ status: 'published' });
    }

    async addReview(bookId, reviewData) {
        return await Book.findByIdAndUpdate(
            bookId,
            { $push: { reviews: reviewData } },
            { new: true }
        );
    }
}

module.exports = new BookDAO();