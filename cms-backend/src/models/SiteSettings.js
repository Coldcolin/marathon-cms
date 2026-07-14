const mongoose = require("mongoose");

const promoTileSchema = new mongoose.Schema(
  {
    image: { type: String, default: "" },
    caption: { type: String, default: "" },
    link: { type: String, default: "" },
  },
  { _id: true }
);

const siteSettingsSchema = new mongoose.Schema(
  {
    heroHeading: { type: String, default: "" },
    heroTagline: { type: String, default: "" },
    themeText: { type: String, default: "" },
    heroImage: { type: String, default: "" },
    registerButtonText: { type: String, default: "Register now" },
    registerButtonLink: { type: String, default: "" },
    readyHeading: { type: String, default: "Are you ready?" },
    readySubtext: { type: String, default: "" },
    promoTiles: { type: [promoTileSchema], default: [] },
  },
  { timestamps: true }
);

// Site settings is a singleton document -- there is always exactly one.
module.exports = mongoose.model("SiteSettings", siteSettingsSchema);
