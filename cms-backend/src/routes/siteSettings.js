const express = require("express");
const SiteSettings = require("../models/SiteSettings");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();

async function getSingleton() {
  let doc = await SiteSettings.findOne();
  if (!doc) {
    doc = await SiteSettings.create({});
  }
  return doc;
}

router.get("/", async (req, res, next) => {
  try {
    res.json(await getSingleton());
  } catch (err) {
    next(err);
  }
});

router.put("/", requireAuth, async (req, res, next) => {
  try {
    const doc = await getSingleton();
    Object.assign(doc, req.body);
    await doc.save();
    res.json(doc);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
