import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";

export default function BlogDynamic() {
  const { ref } = useParams(); // slug or id
  const [blog, setBlog] = useState(null);
  const [status, setStatus] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const load = async () => {
      setStatus("Loading...");
      try {
        // Try slug first, then id fallback
        let res = await axios.get(
          `/server/api/blogs_get.php?slug=${encodeURIComponent(ref)}`
        );
        if (!res.data?.ok) {
          res = await axios.get(
            `/server/api/blogs_get.php?id=${encodeURIComponent(ref)}`
          );
        }
        if (res.data?.ok) {
          setBlog(res.data.blog);
          setStatus("");
        } else {
          setStatus(res.data?.message || "Not found");
        }
      } catch (err) {
        setStatus("Failed to load");
      }
    };
    load();
  }, [ref]);

  if (!blog) {
    return (
      <div className="blog-page">
        <div className="container py-5">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <Link
              to="/resources"
              className="btn btn-warning rounded-3 shadow-sm btn-blog-back"
            >
              <span aria-hidden="true">←</span>
              Back to Resources
            </Link>
          </div>
          <p className="text-muted">{status || "Loading..."}</p>
        </div>
      </div>
    );
  }

  const imageSrc = blog.image_url || "/assets/resourcesBG.jpg"; // fallback image when none uploaded

  return (
    <div className="blog-page">
      <div className="container py-5">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <Link
            to="/resources"
            className="btn btn-warning rounded-3 shadow-sm btn-blog-back"
          >
            <span aria-hidden="true">←</span>
            Back to Resources
          </Link>
        </div>

        <header className="text-center">
          <h1 className="blog-hero-title">{blog.title}</h1>
          <p className="blog-meta mt-2">
            <span className="author">{blog.author || "Admin"}</span> ·{" "}
            <time dateTime={new Date(blog.created_at).toISOString()}>
              {new Date(blog.created_at).toLocaleDateString()}
            </time>
          </p>
          <figure className="blog-figure mt-3">
            <img
              className="img-fluid rounded-4 shadow"
              src={imageSrc}
              alt={blog.title}
            />
          </figure>
        </header>

        <article className="blog-content mt-4">
          {String(blog.body)
            .split(/\r?\n\r?\n+/)
            .map((para, idx) => <p key={idx}>{para.trim()}</p>)}
        </article>
      </div>
    </div>
  );
}
