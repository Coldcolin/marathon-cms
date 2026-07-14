const express = require("express");
const AboutPage = require("../models/AboutPage");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();

router.get("/", async (req, res, next) => {
  try {
    res.json(await AboutPage.find().sort({ slug: 1 }));
  } catch (err) {
    next(err);
  }
});

router.get("/:slug", async (req, res, next) => {
  try {
    const doc = await AboutPage.findOne({ slug: req.params.slug });
    if (!doc) return res.status(404).json({ error: "About page not found." });
    res.json(doc);
  } catch (err) {
    next(err);
  }
});

// Upsert by slug -- the five About sub-pages always exist, editors just update them.
router.put("/:slug", requireAuth, async (req, res, next) => {
  try {
    const doc = await AboutPage.findOneAndUpdate(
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
