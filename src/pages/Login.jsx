import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", password: "" });
  const [status, setStatus] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Logging in...");
    try {
      const res = await axios.post(
        "/server/api/login.php",
        { username: form.username.trim(), password: form.password },
        { withCredentials: true }
      );
      if (res.data?.ok) {
        setStatus("Logged in");
        navigate("/admin");
      } else {
        setStatus(res.data?.message || "Login failed");
      }
    } catch (err) {
      setStatus("Login failed");
    }
  };

  return (
    <div className="login-page">
      <section className="login-hero">
        <div className="container-fluid text-center login-hero-content">
          <h1 className="login-hero-title">Admin Login</h1>
          <p className="mt-2 text-muted">
            Secure access to manage your blogs and site content.
          </p>
        </div>
      </section>

      <section className="login-form-section">
        <div className="container py-5">
          <div className="row justify-content-center">
            <div className="col-md-6 col-lg-5">
              <form onSubmit={handleSubmit} className="auth-card card p-4 p-md-5 shadow-sm">
                <div className="mb-3">
                  <label htmlFor="username" className="form-label fw-semibold">Username</label>
                  <input
                    type="text"
                    id="username"
                    name="username"
                    className="form-control auth-input"
                    value={form.username}
                    onChange={handleChange}
                    required
                    autoComplete="username"
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="password" className="form-label fw-semibold">Password</label>
                  <input
                    type="password"
                    id="password"
                    name="password"
                    className="form-control auth-input"
                    value={form.password}
                    onChange={handleChange}
                    required
                    autoComplete="current-password"
                  />
                </div>

                <div className="auth-actions d-grid gap-2">
                  <button type="submit" className="btn btn-warning">Log In</button>
                </div>
                <div className="text-muted mt-3" aria-live="polite">{status}</div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}