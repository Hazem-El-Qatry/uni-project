import React, { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import axios from "axios";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isAuthed, setIsAuthed] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 2);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await axios.get("/server/api/me.php", { withCredentials: true });
        setIsAuthed(Boolean(res.data?.ok));
      } catch (err) {
        setIsAuthed(false);
      }
    };
    checkAuth();
  }, []);

  const handleLogout = async () => {
    try {
      await axios.post("/server/api/logout.php", {}, { withCredentials: true });
      setIsAuthed(false);
      navigate("/login");
    } catch (err) {
      // no-op
    }
  };

  return (
    <nav
      className={`navbar navbar-expand-lg navbar-dark shadow-sm fixed-top fade-on-scroll ${
        scrolled ? "scrolled" : ""
      }`}
    >
      <div className="container">
        <Link className="navbar-brand fw-bold text-uppercase" to="/">
          <span className="brand-dot">NPO</span>Info
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navMenu"
          aria-controls="navMenu"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navMenu">
          <ul className="navbar-nav ms-auto align-items-lg-center">
            <li className="nav-item px-2">
              <NavLink className="nav-link" to="/">
                Home
              </NavLink>
            </li>
            <li className="nav-item px-2">
              <NavLink className="nav-link" to="/services">
                Services
              </NavLink>
            </li>
            <li className="nav-item px-2">
              <NavLink className="nav-link" to="/industries">
                Industries
              </NavLink>
            </li>
            <li className="nav-item px-2">
              <NavLink className="nav-link" to="/resources">
                Resources
              </NavLink>
            </li>
            <li className="nav-item px-2">
              <NavLink className="btn btn-warning ms-lg-3" to="/contact">
                Get a Quote
              </NavLink>
            </li>
            {isAuthed && (
              <li className="nav-item px-2">
                <NavLink className="btn btn-outline-light ms-lg-2" to="/admin">
                  Dashboard
                </NavLink>
              </li>
            )}
            <li className="nav-item px-2">
              {isAuthed ? (
                <button className="btn btn-outline-light ms-lg-2" onClick={handleLogout} type="button">
                  Logout
                </button>
              ) : (
                <NavLink className="btn btn-outline-light ms-lg-2" to="/login">
                  Admin Login
                </NavLink>
              )}
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
