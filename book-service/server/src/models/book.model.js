const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const BookSchema = new Schema({
    title: {
        type: String,
        required: true,
    },
    author: {
        type: String,
        required: true,
    },
    isbn: {
        type: String,
        unique: true,
        sparse: true,
    },

    status: {
        type: String,
        enum: ['draft', 'published'], // Книга може бути чернеткою або опублікованою
        default: 'draft',
    },

    reviews: [
        {
            rating: { type: Number, min: 1, max: 5 },
            comment: String,
            createdAt: { type: Date, default: Date.now }
        }
    ]
}, { timestamps: true });

module.exports = mongoose.model('Book', BookSchema);