import { useEffect, useState } from "react";
import { api } from "../api/client";
import ImageUploader from "../components/ImageUploader";

const blank = () => ({ title: "", icon: "", bullets: [""], order: 0 });

export default function CategoryCards() {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  function load() {
    return api.get("/category-cards").then(setCards);
  }

  useEffect(() => {
    load().finally(() => setLoading(false));
  }, []);

  function updateLocal(id, field, value) {
    setCards((cs) => cs.map((c) => (c._id === id ? { ...c, [field]: value } : c)));
  }

  function updateBullet(id, index, value) {
    setCards((cs) =>
      cs.map((c) => {
        if (c._id !== id) return c;
        const bullets = [...c.bullets];
        bullets[index] = value;
        return { ...c, bullets };
      })
    );
  }

  function addBullet(id) {
    setCards((cs) => cs.map((c) => (c._id === id ? { ...c, bullets: [...c.bullets, ""] } : c)));
  }

  function removeBullet(id, index) {
    setCards((cs) =>
      cs.map((c) => (c._id === id ? { ...c, bullets: c.bullets.filter((_, i) => i !== index) } : c))
    );
  }

  async function saveCard(card) {
    setError("");
    try {
      const updated = await api.put(`/category-cards/${card._id}`, card);
      setCards((cs) => cs.map((c) => (c._id === card._id ? updated : c)));
    } catch (err) {
      setError(err.message);
    }
  }

  async function addCard() {
    try {
      const created = await api.post("/category-cards", { ...blank(), order: cards.length + 1 });
      setCards((cs) => [...cs, created]);
    } catch (err) {
      setError(err.message);
    }
  }

  async function deleteCard(id) {
    if (!confirm("Delete this category card?")) return;
    try {
      await api.delete(`/category-cards/${id}`);
      setCards((cs) => cs.filter((c) => c._id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) return <div className="page-loading">Loading…</div>;

  return (
    <div>
      <header className="page-header">
        <h1>Participant categories</h1>
        <p className="page-subtitle">The division cards shown on the homepage (Open, Corporate, VVIP/VIP, or any others you add).</p>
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
          <ImageUploader label="Icon" value={card.icon} onChange={(url) => updateLocal(card._id, "icon", url)} />
          <span className="field-label">Bullet points</span>
          {card.bullets.map((bullet, i) => (
            <div className="field-row" key={i}>
              <input value={bullet} onChange={(e) => updateBullet(card._id, i, e.target.value)} />
              <button type="button" className="btn-link" onClick={() => removeBullet(card._id, i)}>
                Remove
              </button>
            </div>
          ))}
          <button type="button" className="btn-secondary" onClick={() => addBullet(card._id)}>
            + Add bullet
          </button>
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
        + Add category card
      </button>
    </div>
  );
}
