require("dotenv").config();
const bcrypt = require("bcryptjs");
const { connectDB } = require("../config/db");
const mongoose = require("mongoose");

const AdminUser = require("../models/AdminUser");
const SiteSettings = require("../models/SiteSettings");
const CategoryCard = require("../models/CategoryCard");
const GetInvolvedCard = require("../models/GetInvolvedCard");
const AboutPage = require("../models/AboutPage");
const ResourceArticle = require("../models/ResourceArticle");
const BlogPost = require("../models/BlogPost");
const DonatePage = require("../models/DonatePage");
const ContactInfo = require("../models/ContactInfo");

const seedData = require("./seedData");

async function seedAdmin() {
  const username = process.env.ADMIN_USERNAME || "admin";
  const password = process.env.ADMIN_PASSWORD;

  if (!password) {
    throw new Error("ADMIN_PASSWORD must be set in .env before seeding.");
  }

  const existing = await AdminUser.findOne({ username });
  if (existing) {
    console.log(`[seed] admin user "${username}" already exists, skipping.`);
    return;
  }

  const passwordHash = await bcrypt.hash(password, 10);
  await AdminUser.create({ username, passwordHash });
  console.log(`[seed] created admin user "${username}".`);
}

async function seedSingleton(Model, data, label) {
  const existing = await Model.findOne();
  if (existing) {
    console.log(`[seed] ${label} already exists, skipping.`);
    return;
  }
  await Model.create(data);
  console.log(`[seed] created ${label}.`);
}

async function seedCollection(Model, items, label, uniqueKey) {
  for (const item of items) {
    const filter = uniqueKey ? { [uniqueKey]: item[uniqueKey] } : item;
    const existing = await Model.findOne(filter);
    if (existing) continue;
    await Model.create(item);
  }
  console.log(`[seed] ensured ${label} (${items.length} items).`);
}

async function run() {
  await connectDB();

  await seedAdmin();
  await seedSingleton(SiteSettings, seedData.siteSettings, "site settings");
  await seedSingleton(DonatePage, seedData.donatePage, "donate page");
  await seedSingleton(ContactInfo, seedData.contactInfo, "contact info");
  await seedCollection(CategoryCard, seedData.categoryCards, "category cards");
  await seedCollection(GetInvolvedCard, seedData.getInvolvedCards, "get involved cards");
  await seedCollection(AboutPage, seedData.aboutPages, "about pages", "slug");
  await seedCollection(ResourceArticle, seedData.resourceArticles, "resource articles", "slug");
  await seedCollection(BlogPost, seedData.blogPosts, "blog posts", "slug");

  console.log("[seed] done.");
  await mongoose.disconnect();
  process.exit(0);
}

run().catch((err) => {
  console.error("[seed] failed:", err);
  process.exit(1);
});
