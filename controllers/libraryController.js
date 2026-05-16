const Library = require('../models/library');

const createBook = async (req, res) => {
  try {
    const { title, edition, topic } = req.body;

    const book = await Library.create({
      title,
      edition,
      topic
    });

    res.status(201).json(book);
  } catch (error) {
    res.status(500).json({ message: 'Error adding book', error: error.message });
  }
};

const getAllBooks = async (req, res) => {
  try {
    const books = await Library.find();
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching books', error: error.message });
  }
};

const getBook = async (req, res) => {
  try {
    const book = await Library.findById(req.params.bookId);

    if (!book) return res.status(404).json({ message: 'Book not found' });

    res.json(book);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching book', error: error.message });
  }
};

const updateBook = async (req, res) => {
  try {
    const book = await Library.findByIdAndUpdate(
      req.params.bookId,
      req.body,
      { new: true, runValidators: true }
    );

    if (!book) return res.status(404).json({ message: 'Book not found' });

    res.json(book);
  } catch (error) {
    res.status(500).json({ message: 'Error updating book', error: error.message });
  }
};

const deleteBook = async (req, res) => {
  try {
    const book = await Library.findByIdAndDelete(req.params.bookId);

    if (!book) return res.status(404).json({ message: 'Book not found' });

    res.json({ message: 'Book deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting book', error: error.message });
  }
};

module.exports={
    createBook,
    getAllBooks,
    getBook,
    updateBook,
    deleteBook
}
