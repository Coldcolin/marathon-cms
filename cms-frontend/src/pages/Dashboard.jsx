import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api/client";

const SECTIONS = [
  { to: "/hero", label: "Home / Hero", hint: "Main heading, tagline, theme text, hero image, promo tiles" },
  { to: "/categories", label: "Participant categories", hint: "Open, Corporate, and VVIP/VIP division cards" },
  { to: "/get-involved", label: "Get involved", hint: "Register, volunteer, sponsor, partner, donate cards" },
  { to: "/about", label: "About pages", hint: "General info, categories, how to register, routes, prizes" },
  { to: "/resources", label: "Resources", hint: "Health, nutrition, and training articles" },
  { to: "/blog", label: "News & Updates", hint: "Blog posts shown on the site" },
  { to: "/donate", label: "Donate page", hint: "Donate heading and supporting copy" },
  { to: "/contact", label: "Contact & footer", hint: "Support email and social links" },
];

export default function Dashboard() {
  const [counts, setCounts] = useState({});

  useEffect(() => {
    Promise.allSettled([
      api.get("/category-cards"),
      api.get("/get-involved-cards"),
      api.get("/blog-posts"),
    ]).then(([categories, getInvolved, blog]) => {
      setCounts({
        categories: categories.status === "fulfilled" ? categories.value.length : null,
        getInvolved: getInvolved.status === "fulfilled" ? getInvolved.value.length : null,
        blog: blog.status === "fulfilled" ? blog.value.length : null,
      });
    });
  }, []);

  return (
    <div>
      <header className="page-header">
        <h1>Dashboard</h1>
        <p className="page-subtitle">
          Everything an organizer needs to update on the Ajegunle City Youth Marathon site, in one place.
        </p>
      </header>

      <div className="stat-row">
        <div className="stat-card">
          <div className="stat-value">{counts.categories ?? "–"}</div>
          <div className="stat-label">Participant categories</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{counts.getInvolved ?? "–"}</div>
          <div className="stat-label">Get involved cards</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{counts.blog ?? "–"}</div>
          <div className="stat-label">News & Updates posts</div>
        </div>
      </div>

      <div className="section-grid">
        {SECTIONS.map((section) => (
          <Link key={section.to} to={section.to} className="section-card">
            <div className="section-card-title">{section.label}</div>
            <div className="section-card-hint">{section.hint}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
