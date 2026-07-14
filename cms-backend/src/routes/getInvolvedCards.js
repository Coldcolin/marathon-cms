const express = require("express");
const GetInvolvedCard = require("../models/GetInvolvedCard");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();

router.get("/", async (req, res, next) => {
  try {
    res.json(await GetInvolvedCard.find().sort({ order: 1, createdAt: 1 }));
  } catch (err) {
    next(err);
  }
});

router.post("/", requireAuth, async (req, res, next) => {
  try {
    res.status(201).json(await GetInvolvedCard.create(req.body));
  } catch (err) {
    next(err);
  }
});

router.put("/:id", requireAuth, async (req, res, next) => {
  try {
    const doc = await GetInvolvedCard.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!doc) return res.status(404).json({ error: "Get Involved card not found." });
    res.json(doc);
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", requireAuth, async (req, res, next) => {
  try {
    const doc = await GetInvolvedCard.findByIdAndDelete(req.params.id);
    if (!doc) return res.status(404).json({ error: "Get Involved card not found." });
    res.status(204).end();
  } catch (err) {
    next(err);
  }
});

module.exports = router;
