const mongoose = require("mongoose");

const categoryCardSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    icon: { type: String, default: "" },
    bullets: { type: [String], default: [] },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("CategoryCard", categoryCardSchema);
