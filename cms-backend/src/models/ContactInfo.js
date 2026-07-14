const mongoose = require("mongoose");

const contactInfoSchema = new mongoose.Schema(
  {
    supportEmail: { type: String, default: "" },
    facebookUrl: { type: String, default: "" },
    instagramUrl: { type: String, default: "" },
    xUrl: { type: String, default: "" },
    address: { type: String, default: "" },
  },
  { timestamps: true }
);

// Singleton document, same pattern as SiteSettings.
module.exports = mongoose.model("ContactInfo", contactInfoSchema);
