const mongoose = require("mongoose");

const donatePageSchema = new mongoose.Schema(
  {
    heading: { type: String, default: "" },
    body: { type: String, default: "" },
    buttonText: { type: String, default: "Donate" },
    buttonLink: { type: String, default: "" },
  },
  { timestamps: true }
);

// Singleton document, same pattern as SiteSettings.
module.exports = mongoose.model("DonatePage", donatePageSchema);
