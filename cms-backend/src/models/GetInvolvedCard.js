const mongoose = require("mongoose");

const getInvolvedCardSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    blurb: { type: String, default: "" },
    image: { type: String, default: "" },
    buttonText: { type: String, default: "Get in touch" },
    buttonLink: { type: String, default: "" },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("GetInvolvedCard", getInvolvedCardSchema);
