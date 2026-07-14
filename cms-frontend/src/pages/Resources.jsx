import { useEffect, useState } from "react";
import { api } from "../api/client";
import ImageUploader from "../components/ImageUploader";
import SaveBar from "../components/SaveBar";

const LABELS = {
  health_tips: "Health tips",
  nutrition_tips: "Nutrition tips",
  training_tips: "Training tips",
  beginners_tips: "Beginners training",
  regular_runners_tips: "Regular runners training",
};

function EditableArticle({ article, onSaved }) {
  const [draft, setDraft] = useState(article);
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
      const updated = await api.put(`/resource-articles/${article.slug}`, draft);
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
      <h2>{LABELS[article.slug] || article.slug}</h2>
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

export default function Resources() {
  const [articles, setArticles] = useState(null);

  useEffect(() => {
    api.get("/resource-articles").then(setArticles);
  }, []);

  function handleSaved(updated) {
    setArticles((as) => as.map((a) => (a.slug === updated.slug ? updated : a)));
  }

  if (!articles) return <div className="page-loading">Loading…</div>;

  return (
    <div>
      <header className="page-header">
        <h1>Resources</h1>
        <p className="page-subtitle">Health, nutrition, and training articles shown on the Resources section of the site.</p>
      </header>
      {articles.map((article) => (
        <EditableArticle key={article.slug} article={article} onSaved={handleSaved} />
      ))}
    </div>
  );
}
