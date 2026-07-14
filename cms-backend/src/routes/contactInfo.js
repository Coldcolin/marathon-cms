const express = require("express");
const ContactInfo = require("../models/ContactInfo");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();

async function getSingleton() {
  let doc = await ContactInfo.findOne();
  if (!doc) {
    doc = await ContactInfo.create({});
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
