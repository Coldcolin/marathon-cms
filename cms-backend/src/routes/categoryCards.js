const express = require("express");
const CategoryCard = require("../models/CategoryCard");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();

router.get("/", async (req, res, next) => {
  try {
    res.json(await CategoryCard.find().sort({ order: 1, createdAt: 1 }));
  } catch (err) {
    next(err);
  }
});

router.post("/", requireAuth, async (req, res, next) => {
  try {
    res.status(201).json(await CategoryCard.create(req.body));
  } catch (err) {
    next(err);
  }
});

router.put("/:id", requireAuth, async (req, res, next) => {
  try {
    const doc = await CategoryCard.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!doc) return res.status(404).json({ error: "Category card not found." });
    res.json(doc);
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", requireAuth, async (req, res, next) => {
  try {
    const doc = await CategoryCard.findByIdAndDelete(req.params.id);
    if (!doc) return res.status(404).json({ error: "Category card not found." });
    res.status(204).end();
  } catch (err) {
    next(err);
  }
});

module.exports = router;
