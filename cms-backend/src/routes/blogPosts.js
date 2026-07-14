const express = require("express");
const BlogPost = require("../models/BlogPost");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();

function slugify(text) {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

router.get("/", async (req, res, next) => {
  try {
    res.json(await BlogPost.find().sort({ publishDate: -1 }));
  } catch (err) {
    next(err);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const doc = await BlogPost.findById(req.params.id);
    if (!doc) return res.status(404).json({ error: "Blog post not found." });
    res.json(doc);
  } catch (err) {
    next(err);
  }
});

router.post("/", requireAuth, async (req, res, next) => {
  try {
    const body = { ...req.body };
    if (!body.slug && body.title) body.slug = slugify(body.title);
    res.status(201).json(await BlogPost.create(body));
  } catch (err) {
    next(err);
  }
});

router.put("/:id", requireAuth, async (req, res, next) => {
  try {
    const doc = await BlogPost.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!doc) return res.status(404).json({ error: "Blog post not found." });
    res.json(doc);
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", requireAuth, async (req, res, next) => {
  try {
    const doc = await BlogPost.findByIdAndDelete(req.params.id);
    if (!doc) return res.status(404).json({ error: "Blog post not found." });
    res.status(204).end();
  } catch (err) {
    next(err);
  }
});

module.exports = router;
