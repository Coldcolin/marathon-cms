import { useEffect, useState } from "react";
import { api } from "../api/client";
import SaveBar from "../components/SaveBar";

export default function Contact() {
  const [info, setInfo] = useState(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/contact-info").then(setInfo);
  }, []);

  function update(field, value) {
    setInfo((i) => ({ ...i, [field]: value }));
    setSaved(false);
  }

  async function handleSave() {
    setSaving(true);
    setError("");
    try {
      const updated = await api.put("/contact-info", info);
      setInfo(updated);
      setSaved(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  if (!info) return <div className="page-loading">Loading…</div>;

  return (
    <div>
      <header className="page-header">
        <h1>Contact & footer</h1>
        <p className="page-subtitle">Support email and social links shown across the site.</p>
      </header>

      <section className="panel">
        <label className="field">
          <span className="field-label">Support email</span>
          <input value={info.supportEmail} onChange={(e) => update("supportEmail", e.target.value)} />
        </label>
        <label className="field">
          <span className="field-label">Address</span>
          <input value={info.address} onChange={(e) => update("address", e.target.value)} />
        </label>
        <label className="field">
          <span className="field-label">Facebook URL</span>
          <input value={info.facebookUrl} onChange={(e) => update("facebookUrl", e.target.value)} />
        </label>
        <label className="field">
          <span className="field-label">Instagram URL</span>
          <input value={info.instagramUrl} onChange={(e) => update("instagramUrl", e.target.value)} />
        </label>
        <label className="field">
          <span className="field-label">X (Twitter) URL</span>
          <input value={info.xUrl} onChange={(e) => update("xUrl", e.target.value)} />
        </label>
        <SaveBar saving={saving} saved={saved} error={error} onSave={handleSave} />
      </section>
    </div>
  );
}
