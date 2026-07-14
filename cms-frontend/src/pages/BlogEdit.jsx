import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../api/client";
import ImageUploader from "../components/ImageUploader";

const blank = () => ({
  title: "",
  slug: "",
  coverImage: "",
  excerpt: "",
  body: "",
  publishDate: new Date().toISOString().slice(0, 10),
  published: true,
});

export default function BlogEdit() {
  const { id } = useParams();
  const isNew = id === "new";
  const navigate = useNavigate();
  const [post, setPost] = useState(isNew ? blank() : null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isNew) {
      api.get(`/blog-posts/${id}`).then((p) =>
        setPost({ ...p, publishDate: new Date(p.publishDate).toISOString().slice(0, 10) })
      );
    }
  }, [id, isNew]);

  function update(field, value) {
    setPost((p) => ({ ...p, [field]: value }));
  }

  async function handleSave() {
    setSaving(true);
    setError("");
    try {
      if (isNew) {
        await api.post("/blog-posts", post);
      } else {
        await api.put(`/blog-posts/${id}`, post);
      }
      navigate("/blog");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  if (!post) return <div className="page-loading">Loading…</div>;

  return (
    <div>
      <header className="page-header">
        <h1>{isNew ? "New post" : "Edit post"}</h1>
      </header>

      <section className="panel">
        <label className="field">
          <span className="field-label">Title</span>
          <input value={post.title} onChange={(e) => update("title", e.target.value)} />
        </label>
        <label className="field">
          <span className="field-label">Slug</span>
          <input
            value={post.slug}
            onChange={(e) => update("slug", e.target.value)}
            placeholder="auto-generated from title if left blank"
          />
        </label>
        <ImageUploader label="Cover image" value={post.coverImage} onChange={(url) => update("coverImage", url)} />
        <label className="field">
          <span className="field-label">Excerpt</span>
          <textarea rows={3} value={post.excerpt} onChange={(e) => update("excerpt", e.target.value)} />
        </label>
        <label className="field">
          <span className="field-label">Body</span>
          <textarea rows={10} value={post.body} onChange={(e) => update("body", e.target.value)} />
        </label>
        <div className="field-row">
          <label className="field">
            <span className="field-label">Publish date</span>
            <input type="date" value={post.publishDate} onChange={(e) => update("publishDate", e.target.value)} />
          </label>
          <label className="field field-checkbox">
            <input
              type="checkbox"
              checked={post.published}
              onChange={(e) => update("published", e.target.checked)}
            />
            <span>Published</span>
          </label>
        </div>
        {error && <div className="error-text">{error}</div>}
        <div className="panel-footer-row">
          <button type="button" className="btn-primary" onClick={handleSave} disabled={saving}>
            {saving ? "Saving…" : "Save post"}
          </button>
          <button type="button" className="btn-secondary" onClick={() => navigate("/blog")}>
            Cancel
          </button>
        </div>
      </section>
    </div>
  );
}
