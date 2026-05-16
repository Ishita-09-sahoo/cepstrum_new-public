const express = require("express");
const router = express.Router();
const Inspire = require("../models/inspire");
const { auth } = require("../middlewares/auth");
const checkOwnership = require("../middlewares/checkOwnership");

// read:open
router.get("/", async (req, res) => {
  const articles = await Inspire.find().sort({ createdAt: -1 });
  res.json(articles);
});

router.get("/:id", async (req, res) => {
  const article = await Inspire.findById(req.params.id);
  if (!article) return res.status(404).json({ message: "Not found" });
  res.json(article);
});

// create:logged in
router.post("/", auth, async (req, res) => {
  const article = new Inspire({
    ...req.body,
    createdBy: req.user.id
  });
  const saved = await article.save();
  res.status(201).json(saved);
});

// update: creator or admin
router.put("/:id", auth, checkOwnership(Inspire), async (req, res) => {
  const updated = await Inspire.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  );
  res.json(updated);
});

// delete: creator or admin
router.delete("/:id", auth, checkOwnership(Inspire), async (req, res) => {
  await Inspire.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted successfully" });
});

module.exports = router;
