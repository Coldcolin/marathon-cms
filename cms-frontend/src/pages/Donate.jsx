import { useEffect, useState } from "react";
import { api } from "../api/client";
import SaveBar from "../components/SaveBar";

export default function Donate() {
  const [page, setPage] = useState(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/donate-page").then(setPage);
  }, []);

  function update(field, value) {
    setPage((p) => ({ ...p, [field]: value }));
    setSaved(false);
  }

  async function handleSave() {
    setSaving(true);
    setError("");
    try {
      const updated = await api.put("/donate-page", page);
      setPage(updated);
      setSaved(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  if (!page) return <div className="page-loading">Loading…</div>;

  return (
    <div>
      <header className="page-header">
        <h1>Donate page</h1>
        <p className="page-subtitle">The heading, copy, and call-to-action button for the Donate page.</p>
      </header>

      <section className="panel">
        <label className="field">
          <span className="field-label">Heading</span>
          <input value={page.heading} onChange={(e) => update("heading", e.target.value)} />
        </label>
        <label className="field">
          <span className="field-label">Body</span>
          <textarea rows={6} value={page.body} onChange={(e) => update("body", e.target.value)} />
        </label>
        <div className="field-row">
          <label className="field">
            <span className="field-label">Button text</span>
            <input value={page.buttonText} onChange={(e) => update("buttonText", e.target.value)} />
          </label>
          <label className="field">
            <span className="field-label">Button link</span>
            <input value={page.buttonLink} onChange={(e) => update("buttonLink", e.target.value)} />
          </label>
        </div>
        <SaveBar saving={saving} saved={saved} error={error} onSave={handleSave} />
      </section>
    </div>
  );
}
