const Inplace = require("../models/inplace.model");

const createArticle = async (req, res) => {
  try {
    const { 
        articleType,
        title,
        username,
        summary,
        paragraph,
        coverimage,
        createdAt
     } = req.body;

    const article = await Inplace.create({ 
        articleType,
        title,
        username,
        summary,
        paragraph,
        coverimage,
        createdAt
    });

    res.status(200).json(article);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error in creating article: ", error: error.message });
  }
};

const getArticlebyId = async (req, res) => {
  try {
    const article = await Inplace.findbyId(req.params.Id);

    if (!article) {
      return res.status(404).json({ message: "Invalid Id" });
    }

    res.status(200).json(article);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching article: ", error: error.message });
  }
};

const getAllArticles = async (req, res) => {
  try {
    const articles = await Inplace.find().sort({ createdAt: -1 });

    res.status(200).json(articles);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching articles: ", error: error.message });
  }
};

const updateArticle = async (req, res) => {
  try {
    const updatedarticle = await Inplace.findbyIdAndUpdate(
      req.params.Id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedarticle) {
      return res.status(404).json({ message: "Article not found" });
    }

    res.status(200).json(updatedarticle);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error updation article: ", error: error.message });
  }
};

const deleteArticle = async (req, res) => {
  try {
    const deletedarticle = await Inplace.findbyIdAndDelete(req.params.Id);

    if (!deletedarticle) {
      return res.status(404).json({ message: "Article not found" });
    }

    res.status(200).json(deletedarticle);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error deleting article: ", error: error.message });
  }
};

module.exports = {
  createArticle,
  getArticlebyId,
  getAllArticles,
  updateArticle,
  deleteArticle,
};
