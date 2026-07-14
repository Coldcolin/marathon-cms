const express = require("express");
const multer = require("multer");
const path = require("path");
const crypto = require("crypto");
const fs = require("fs");
const Media = require("../models/Media");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();

const uploadsDir = path.join(__dirname, "..", "..", "uploads");
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadsDir),
  filename: (req, file, cb) => {
    const unique = crypto.randomBytes(8).toString("hex");
    cb(null, `${Date.now()}-${unique}${path.extname(file.originalname)}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 8 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (!/^image\//.test(file.mimetype)) {
      return cb(new Error("Only image uploads are allowed."));
    }
    cb(null, true);
  },
});

router.get("/", requireAuth, async (req, res, next) => {
  try {
    res.json(await Media.find().sort({ createdAt: -1 }));
  } catch (err) {
    next(err);
  }
});

router.post("/", requireAuth, upload.single("file"), async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No file uploaded." });
    const url = `/uploads/${req.file.filename}`;
    const doc = await Media.create({
      filename: req.file.filename,
      originalName: req.file.originalname,
      url,
    });
    res.status(201).json(doc);
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", requireAuth, async (req, res, next) => {
  try {
    const doc = await Media.findByIdAndDelete(req.params.id);
    if (!doc) return res.status(404).json({ error: "Media item not found." });
    const filePath = path.join(uploadsDir, doc.filename);
    fs.unlink(filePath, () => {});
    res.status(204).end();
  } catch (err) {
    next(err);
  }
});

module.exports = router;
