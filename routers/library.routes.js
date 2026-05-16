const express = require('express');
const router = express.Router();

const {
  createBook,
  getAllBooks,
  getBook,
  updateBook,
  deleteBook
} = require('../controllers/libraryController');

const { auth } = require('../middlewares/authMiddleware');
const { checkRole } = require('../middlewares/roleMiddleware');

router.post('/', auth, checkRole('admin'), createBook);

router.get('/', auth, getAllBooks);

router.get('/:bookId', auth, getBook);

router.put('/:bookId', auth, checkRole('admin'), updateBook);

router.delete('/:bookId', auth, checkRole('admin'), deleteBook);

module.exports = router;
