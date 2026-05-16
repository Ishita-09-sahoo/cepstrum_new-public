const express = require("express");
const router = express.Router();

const {
  createArticle,
  getArticlebyId,
  getAllArticles,
  updateArticle,
  deleteArticle,
} = require("../controllers/inphaseController");

const { auth } = require('../middlewares/authMiddleware');
const { checkRole } = require('../middlewares/roleMiddleware');


router.post('/', auth, checkRole('admin'), createArticle);

router.get('/:Id', getArticlebyId);
router.get('/', getAllArticles);

router.put('/:Id', auth, checkRole('admin'), updateArticle);

router.delete('/:Id', auth, checkRole('admin'), deleteArticle);

module.exports = router;