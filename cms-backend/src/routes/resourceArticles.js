const express = require("express");
const ResourceArticle = require("../models/ResourceArticle");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();

router.get("/", async (req, res, next) => {
  try {
    res.json(await ResourceArticle.find().sort({ slug: 1 }));
  } catch (err) {
    next(err);
  }
});

router.get("/:slug", async (req, res, next) => {
  try {
    const doc = await ResourceArticle.findOne({ slug: req.params.slug });
    if (!doc) return res.status(404).json({ error: "Resource article not found." });
    res.json(doc);
  } catch (err) {
    next(err);
  }
});

// Upsert by slug -- the five resource articles always exist, editors just update them.
router.put("/:slug", requireAuth, async (req, res, next) => {
  try {
    const doc = await ResourceArticle.findOneAndUpdate(
      { slug: req.params.slug },
      { ...req.body, slug: req.params.slug },
      { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
    );
    res.json(doc);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
