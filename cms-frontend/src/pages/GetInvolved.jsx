import { useEffect, useState } from "react";
import { api } from "../api/client";
import ImageUploader from "../components/ImageUploader";

const blank = () => ({ title: "", blurb: "", image: "", buttonText: "Get in touch", buttonLink: "", order: 0 });

export default function GetInvolved() {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/get-involved-cards")
      .then(setCards)
      .finally(() => setLoading(false));
  }, []);

  function updateLocal(id, field, value) {
    setCards((cs) => cs.map((c) => (c._id === id ? { ...c, [field]: value } : c)));
  }

  async function saveCard(card) {
    setError("");
    try {
      const updated = await api.put(`/get-involved-cards/${card._id}`, card);
      setCards((cs) => cs.map((c) => (c._id === card._id ? updated : c)));
    } catch (err) {
      setError(err.message);
    }
  }

  async function addCard() {
    try {
      const created = await api.post("/get-involved-cards", { ...blank(), order: cards.length + 1 });
      setCards((cs) => [...cs, created]);
    } catch (err) {
      setError(err.message);
    }
  }

  async function deleteCard(id) {
    if (!confirm("Delete this card?")) return;
    try {
      await api.delete(`/get-involved-cards/${id}`);
      setCards((cs) => cs.filter((c) => c._id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) return <div className="page-loading">Loading…</div>;

  return (
    <div>
      <header className="page-header">
        <h1>Get involved</h1>
        <p className="page-subtitle">Register, Volunteer, Media accreditation, Sponsor, Partner, Donate — or any other action cards.</p>
      </header>

      {error && <div className="error-text">{error}</div>}

      {cards.map((card) => (
        <section className="panel" key={card._id}>
          <div className="panel-header-row">
            <label className="field field-grow">
              <span className="field-label">Title</span>
              <input value={card.title} onChange={(e) => updateLocal(card._id, "title", e.target.value)} />
            </label>
            <label className="field">
              <span className="field-label">Order</span>
              <input
                type="number"
                value={card.order}
                onChange={(e) => updateLocal(card._id, "order", Number(e.target.value))}
              />
            </label>
          </div>
          <ImageUploader label="Image" value={card.image} onChange={(url) => updateLocal(card._id, "image", url)} />
          <label className="field">
            <span className="field-label">Blurb</span>
            <textarea rows={2} value={card.blurb} onChange={(e) => updateLocal(card._id, "blurb", e.target.value)} />
          </label>
          <div className="field-row">
            <label className="field">
              <span className="field-label">Button text</span>
              <input value={card.buttonText} onChange={(e) => updateLocal(card._id, "buttonText", e.target.value)} />
            </label>
            <label className="field">
              <span className="field-label">Button link</span>
              <input value={card.buttonLink} onChange={(e) => updateLocal(card._id, "buttonLink", e.target.value)} />
            </label>
          </div>
          <div className="panel-footer-row">
            <button type="button" className="btn-primary" onClick={() => saveCard(card)}>
              Save
            </button>
            <button type="button" className="btn-danger" onClick={() => deleteCard(card._id)}>
              Delete card
            </button>
          </div>
        </section>
      ))}

      <button type="button" className="btn-secondary" onClick={addCard}>
        + Add card
      </button>
    </div>
  );
}
