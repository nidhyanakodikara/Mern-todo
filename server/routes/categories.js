// server/routes/categories.js
const express = require("express");
const router = express.Router();
const Category = require("../models/Category");

// GET all categories
router.get("/", async (req, res) => {
  try {
    const cats = await Category.find().sort({ name: 1 });
    res.json(cats);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST new category
router.post("/", async (req, res) => {
  try {
    const { name } = req.body;
    if (!name || !name.trim()) return res.status(400).json({ message: "Name required" });

    // Upsert-like behavior: create only if doesn't exist
    let cat = await Category.findOne({ name: name.trim() });
    if (cat) return res.status(200).json(cat);

    cat = new Category({ name: name.trim() });
    const saved = await cat.save();
    res.status(201).json(saved);
  } catch (err) {
    if (err.code === 11000) return res.status(409).json({ message: "Category exists" });
    res.status(500).json({ message: err.message });
  }
});

// DELETE category (careful — consider cascade handling)
router.delete("/:id", async (req, res) => {
  try {
    await Category.findByIdAndDelete(req.params.id);
    res.json({ message: "Category deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
