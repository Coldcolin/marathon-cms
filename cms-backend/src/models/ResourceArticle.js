const mongoose = require("mongoose");

const RESOURCE_SLUGS = [
  "health_tips",
  "nutrition_tips",
  "training_tips",
  "beginners_tips",
  "regular_runners_tips",
];

const resourceArticleSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, enum: RESOURCE_SLUGS },
    title: { type: String, required: true },
    body: { type: String, default: "" },
    image: { type: String, default: "" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("ResourceArticle", resourceArticleSchema);
module.exports.RESOURCE_SLUGS = RESOURCE_SLUGS;
