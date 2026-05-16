const express = require("express");
const router = express.Router();

const {
  createArticle,
  getArticlebyId,
  getAllArticles,
  updateArticle,
  deleteArticle,
} = require("../controllers/inplaceController");

router.post('/', createArticle);

router.get('/:Id', getArticlebyId);
router.get('/', getAllArticles);

router.put('/:Id', updateArticle);

router.delete('/:Id', deleteArticle);

module.exports = router;