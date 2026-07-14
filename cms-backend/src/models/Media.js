const mongoose = require("mongoose");

const mediaSchema = new mongoose.Schema(
  {
    filename: { type: String, required: true },
    originalName: { type: String, default: "" },
    url: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Media", mediaSchema);
