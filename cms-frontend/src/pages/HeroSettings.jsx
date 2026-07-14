import { useEffect, useState } from "react";
import { api } from "../api/client";
import ImageUploader from "../components/ImageUploader";
import SaveBar from "../components/SaveBar";

const emptyTile = () => ({ image: "", caption: "", link: "" });

export default function HeroSettings() {
  const [settings, setSettings] = useState(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/site-settings").then(setSettings);
  }, []);

  function update(field, value) {
    setSettings((s) => ({ ...s, [field]: value }));
    setSaved(false);
  }

  function updateTile(index, field, value) {
    setSettings((s) => {
      const promoTiles = [...s.promoTiles];
      promoTiles[index] = { ...promoTiles[index], [field]: value };
      return { ...s, promoTiles };
    });
    setSaved(false);
  }

  function addTile() {
    setSettings((s) => ({ ...s, promoTiles: [...s.promoTiles, emptyTile()] }));
  }

  function removeTile(index) {
    setSettings((s) => ({ ...s, promoTiles: s.promoTiles.filter((_, i) => i !== index) }));
  }

  async function handleSave() {
    setSaving(true);
    setError("");
    try {
      const updated = await api.put("/site-settings", settings);
      setSettings(updated);
      setSaved(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  if (!settings) return <div className="page-loading">Loading…</div>;

  return (
    <div>
      <header className="page-header">
        <h1>Home / Hero</h1>
        <p className="page-subtitle">The main heading, tagline, theme banner, and the three promo tiles on the homepage.</p>
      </header>

      <section className="panel">
        <h2>Hero</h2>
        <label className="field">
          <span className="field-label">Main heading</span>
          <input value={settings.heroHeading} onChange={(e) => update("heroHeading", e.target.value)} />
        </label>
        <label className="field">
          <span className="field-label">Tagline</span>
          <input value={settings.heroTagline} onChange={(e) => update("heroTagline", e.target.value)} />
        </label>
        <label className="field">
          <span className="field-label">Theme text</span>
          <textarea rows={2} value={settings.themeText} onChange={(e) => update("themeText", e.target.value)} />
        </label>
        <ImageUploader label="Hero background image" value={settings.heroImage} onChange={(url) => update("heroImage", url)} />
        <div className="field-row">
          <label className="field">
            <span className="field-label">Register button text</span>
            <input value={settings.registerButtonText} onChange={(e) => update("registerButtonText", e.target.value)} />
          </label>
          <label className="field">
            <span className="field-label">Register button link</span>
            <input value={settings.registerButtonLink} onChange={(e) => update("registerButtonLink", e.target.value)} />
          </label>
        </div>
      </section>

      <section className="panel">
        <h2>"Are you ready?" banner</h2>
        <div className="field-row">
          <label className="field">
            <span className="field-label">Heading</span>
            <input value={settings.readyHeading} onChange={(e) => update("readyHeading", e.target.value)} />
          </label>
          <label className="field">
            <span className="field-label">Subtext</span>
            <input value={settings.readySubtext} onChange={(e) => update("readySubtext", e.target.value)} />
          </label>
        </div>
      </section>

      <section className="panel">
        <div className="panel-header-row">
          <h2>Promo tiles</h2>
          <button type="button" className="btn-secondary" onClick={addTile}>
            + Add tile
          </button>
        </div>
        {settings.promoTiles.map((tile, index) => (
          <div className="subpanel" key={tile._id || index}>
            <div className="panel-header-row">
              <span className="field-label">Tile {index + 1}</span>
              <button type="button" className="btn-link" onClick={() => removeTile(index)}>
                Remove
              </button>
            </div>
            <ImageUploader label="Image" value={tile.image} onChange={(url) => updateTile(index, "image", url)} />
            <label className="field">
              <span className="field-label">Caption</span>
              <textarea rows={2} value={tile.caption} onChange={(e) => updateTile(index, "caption", e.target.value)} />
            </label>
            <label className="field">
              <span className="field-label">Link</span>
              <input value={tile.link} onChange={(e) => updateTile(index, "link", e.target.value)} />
            </label>
          </div>
        ))}
      </section>

      <SaveBar saving={saving} saved={saved} error={error} onSave={handleSave} />
    </div>
  );
}
