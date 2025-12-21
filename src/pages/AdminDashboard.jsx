import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [status, setStatus] = useState("");
  const [blogs, setBlogs] = useState([]);
  const [form, setForm] = useState({ title: "", body: "", slug: "", imageFile: null });

  const loadBlogs = async () => {
    try {
      const res = await axios.get("/server/api/blogs_list.php", { withCredentials: true });
      setBlogs(res.data?.blogs || []);
    } catch (err) {
      // ignore list errors
    }
  };

  const checkAuth = async () => {
    try {
      const res = await axios.get("/server/api/me.php", { withCredentials: true });
      if (!res.data?.ok) throw new Error("not ok");
    } catch (err) {
      navigate("/login");
    }
  };

  useEffect(() => {
    checkAuth();
    loadBlogs();
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image") {
      setForm((prev) => ({ ...prev, imageFile: files?.[0] || null }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    setStatus("Creating...");
    try {
      const fd = new FormData();
      fd.append("title", form.title.trim());
      fd.append("body", form.body.trim());
      if (form.slug.trim()) fd.append("slug", form.slug.trim());
      if (form.imageFile) fd.append("image", form.imageFile);
      const res = await axios.post("/server/api/blogs_create.php", fd, { withCredentials: true });
      if (res.data?.ok) {
        setStatus("Created");
        setForm({ title: "", body: "", slug: "", imageFile: null });
        loadBlogs();
      } else {
        setStatus(res.data?.message || "Create failed");
      }
    } catch (err) {
      setStatus("Create failed");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this blog?")) return;
    setStatus("Deleting...");
    try {
      const res = await axios.post("/server/api/blogs_delete.php", { id }, { withCredentials: true });
      if (res.data?.ok) {
        setStatus("Deleted");
        loadBlogs();
      } else {
        setStatus(res.data?.message || "Delete failed");
      }
    } catch (err) {
      setStatus("Delete failed");
    }
  };

  // Logout is handled via the global navbar; no local logout here.

  return (
    <div className="admin-page">
      <section className="resources-hero">
        <div className="container-fluid text-center resources-hero-content">
          <h1 className="resources-hero-title">Admin Dashboard</h1>
          <p className="text-muted">Manage blogs and resources</p>
        </div>
      </section>

      <div className="container py-5">
        <div className="text-center mb-4">
          <h2 className="section-title mb-2">Blog Management</h2>
        </div>

        <div className="row g-4">
          <div className="col-md-6">
            <div className="card p-4 shadow-sm rounded-4">
              <h4>Create Blog</h4>
              {/* form unchanged */}
              <form onSubmit={handleCreate}>
                <div className="mb-3">
                  <label htmlFor="title" className="form-label">Title</label>
                  <input type="text" id="title" name="title" className="form-control" value={form.title} onChange={handleChange} required />
                </div>
                <div className="mb-3">
                  <label htmlFor="slug" className="form-label">Slug (optional)</label>
                  <input type="text" id="slug" name="slug" className="form-control" value={form.slug} onChange={handleChange} />
                  <div className="form-text">Example: "my-first-blog"</div>
                </div>
                <div className="mb-3">
                  <label htmlFor="image" className="form-label">Featured Image (optional)</label>
                  <input type="file" id="image" name="image" className="form-control" accept="image/*" onChange={handleChange} />
                </div>
                <div className="mb-3">
                  <label htmlFor="body" className="form-label">Body</label>
                  <textarea id="body" name="body" className="form-control" rows={8} value={form.body} onChange={handleChange} required />
                </div>
                <button type="submit" className="btn btn-warning">Publish</button>
                <div className="text-muted mt-2" aria-live="polite">{status}</div>
              </form>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card p-4 shadow-sm rounded-4">
              <h4>Existing Blogs</h4>
              {/* list unchanged */}
              {blogs.length === 0 ? (
                <p className="text-muted">No blogs yet.</p>
              ) : (
                <ul className="list-group">
                  {blogs.map((b) => (
                    <li key={b.id} className="list-group-item d-flex justify-content-between align-items-start">
                      <div>
                        <div className="fw-bold">{b.title}</div>
                        <small className="text-muted">By {b.author} · {new Date(b.created_at).toLocaleString()}</small>
                      </div>
                      <div>
                        <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(b.id)}>Delete</button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}