const express = require("express");
const router = express.Router();
const Inplex = require("../models/inplex");
const { auth } = require("../middlewares/auth");
const checkOwnership = require("../middlewares/checkOwnership");

// read:open
router.get("/", async (req, res) => {
  const records = await Inplex.find().sort({ year: -1 });
  res.json(records);
});

router.get("/:id", async (req, res) => {
  const record = await Inplex.findById(req.params.id);
  if (!record) return res.status(404).json({ message: "Not found" });
  res.json(record);
});

// create:logged in
router.post("/", auth, async (req, res) => {
  const record = new Inplex({
    ...req.body,
    createdBy: req.user.id
  });
  const saved = await record.save();
  res.status(201).json(saved);
});

// update:creator or admin
router.put("/:id", auth, checkOwnership(Inplex), async (req, res) => {
  const updated = await Inplex.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  );
  res.json(updated);
});

// delete:creator or admin
router.delete("/:id", auth, checkOwnership(Inplex), async (req, res) => {
  await Inplex.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted successfully" });
});

module.exports = router;
