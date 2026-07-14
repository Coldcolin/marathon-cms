const mongoose = require("mongoose");

const ABOUT_SLUGS = [
  "general_info",
  "category_of_participant",
  "how_to_register",
  "routes_and_map",
  "prizes",
];

const aboutPageSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, enum: ABOUT_SLUGS },
    title: { type: String, required: true },
    body: { type: String, default: "" },
    image: { type: String, default: "" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("AboutPage", aboutPageSchema);
module.exports.ABOUT_SLUGS = ABOUT_SLUGS;
