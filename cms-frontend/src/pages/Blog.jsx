import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api/client";

export default function Blog() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  function load() {
    return api.get("/blog-posts").then(setPosts);
  }

  useEffect(() => {
    load().finally(() => setLoading(false));
  }, []);

  async function deletePost(id) {
    if (!confirm("Delete this post?")) return;
    try {
      await api.delete(`/blog-posts/${id}`);
      setPosts((ps) => ps.filter((p) => p._id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) return <div className="page-loading">Loading…</div>;

  return (
    <div>
      <header className="page-header">
        <div className="panel-header-row">
          <div>
            <h1>News & Updates</h1>
            <p className="page-subtitle">Blog posts shown on the site.</p>
          </div>
          <Link to="/blog/new" className="btn-primary">
            + New post
          </Link>
        </div>
      </header>

      {error && <div className="error-text">{error}</div>}

      <table className="data-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Publish date</th>
            <th>Status</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {posts.map((post) => (
            <tr key={post._id}>
              <td>{post.title}</td>
              <td>{new Date(post.publishDate).toLocaleDateString()}</td>
              <td>{post.published ? "Published" : "Draft"}</td>
              <td className="table-actions">
                <Link to={`/blog/${post._id}`}>Edit</Link>
                <button type="button" className="btn-link" onClick={() => deletePost(post._id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
          {posts.length === 0 && (
            <tr>
              <td colSpan={4} className="empty-cell">
                No posts yet.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
