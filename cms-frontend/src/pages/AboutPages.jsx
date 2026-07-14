import { useEffect, useState } from "react";
import { api } from "../api/client";
import ImageUploader from "../components/ImageUploader";
import SaveBar from "../components/SaveBar";

const LABELS = {
  general_info: "General info",
  category_of_participant: "Category of participants",
  how_to_register: "How to register",
  routes_and_map: "Routes & map",
  prizes: "Prizes",
};

function EditableAboutPage({ page, onSaved }) {
  const [draft, setDraft] = useState(page);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  function update(field, value) {
    setDraft((d) => ({ ...d, [field]: value }));
    setSaved(false);
  }

  async function handleSave() {
    setSaving(true);
    setError("");
    try {
      const updated = await api.put(`/about-pages/${page.slug}`, draft);
      setDraft(updated);
      setSaved(true);
      onSaved(updated);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="panel">
      <h2>{LABELS[page.slug] || page.slug}</h2>
      <label className="field">
        <span className="field-label">Title</span>
        <input value={draft.title} onChange={(e) => update("title", e.target.value)} />
      </label>
      <ImageUploader label="Image" value={draft.image} onChange={(url) => update("image", url)} />
      <label className="field">
        <span className="field-label">Body</span>
        <textarea rows={6} value={draft.body} onChange={(e) => update("body", e.target.value)} />
      </label>
      <SaveBar saving={saving} saved={saved} error={error} onSave={handleSave} />
    </section>
  );
}

export default function AboutPages() {
  const [pages, setPages] = useState(null);

  useEffect(() => {
    api.get("/about-pages").then(setPages);
  }, []);

  function handleSaved(updated) {
    setPages((ps) => ps.map((p) => (p.slug === updated.slug ? updated : p)));
  }

  if (!pages) return <div className="page-loading">Loading…</div>;

  return (
    <div>
      <header className="page-header">
        <h1>About pages</h1>
        <p className="page-subtitle">The five About sub-pages: general info, participant categories, registration, routes & map, and prizes.</p>
      </header>
      {pages.map((page) => (
        <EditableAboutPage key={page.slug} page={page} onSaved={handleSaved} />
      ))}
    </div>
  );
}
