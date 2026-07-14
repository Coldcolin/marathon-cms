const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const path = require("path");

const { notFound, errorHandler } = require("./middleware/errorHandler");

const authRoutes = require("./routes/auth");
const siteSettingsRoutes = require("./routes/siteSettings");
const categoryCardRoutes = require("./routes/categoryCards");
const getInvolvedCardRoutes = require("./routes/getInvolvedCards");
const aboutPageRoutes = require("./routes/aboutPages");
const resourceArticleRoutes = require("./routes/resourceArticles");
const blogPostRoutes = require("./routes/blogPosts");
const donatePageRoutes = require("./routes/donatePage");
const contactInfoRoutes = require("./routes/contactInfo");
const mediaRoutes = require("./routes/media");

function createApp() {
  const app = express();

  const allowedOrigins = (process.env.CORS_ORIGIN || "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

  app.use(
    cors({
      origin: allowedOrigins.length ? allowedOrigins : true,
    })
  );
  app.use(express.json({ limit: "2mb" }));
  app.use(morgan("dev"));
  app.use("/uploads", express.static(path.join(__dirname, "..", "uploads")));

  app.get("/api/health", (req, res) => res.json({ status: "ok" }));

  app.use("/api/auth", authRoutes);
  app.use("/api/site-settings", siteSettingsRoutes);
  app.use("/api/category-cards", categoryCardRoutes);
  app.use("/api/get-involved-cards", getInvolvedCardRoutes);
  app.use("/api/about-pages", aboutPageRoutes);
  app.use("/api/resource-articles", resourceArticleRoutes);
  app.use("/api/blog-posts", blogPostRoutes);
  app.use("/api/donate-page", donatePageRoutes);
  app.use("/api/contact-info", contactInfoRoutes);
  app.use("/api/media", mediaRoutes);

  app.use(notFound);
  app.use(errorHandler);

  return app;
}

module.exports = { createApp };
