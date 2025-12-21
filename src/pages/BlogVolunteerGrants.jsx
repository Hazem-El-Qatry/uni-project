import React, { useEffect } from "react";
import { Link } from "react-router-dom";

export default function BlogVolunteerGrants() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="blog-page">
      <div className="container py-5">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <Link to="/resources" className="btn btn-warning rounded-3 shadow-sm btn-blog-back">
            <span aria-hidden="true">←</span>
            Back to Resources
          </Link>
        </div>

        <header className="text-center">
          <h1 className="blog-hero-title">Activate Volunteer Grants To Accelerate Impact</h1>
          <p className="blog-meta mt-2">
            <span className="author">NPOInfo Team</span> · <time dateTime="2025-01-04">Jan 4, 2025</time>
          </p>
          <p className="lead mt-3">
            Many employers reward volunteer service with grants tied to hours.
            Help supporters unlock these funds by simplifying the process and tracking.
          </p>
          <figure className="blog-figure mt-3">
            <img
              className="img-fluid rounded-4 shadow"
              src="https://picsum.photos/id/1011/1200/600"
              alt="Volunteer grants"
            />
            <figcaption className="text-muted small mt-2">Translate volunteer energy into tangible funding.</figcaption>
          </figure>
        </header>

        <article className="blog-content mt-4">
          <h2>How to Activate Volunteer Grants</h2>
          <ol>
            <li>Publish clear step-by-step instructions for eligible employers.</li>
            <li>Provide hour tracking and verification forms.</li>
            <li>Recognize volunteers and report grant impact.</li>
          </ol>

          <h3 className="mt-4">Make It Easy for Volunteers</h3>
          <p>
            Create templated letters, forms, and FAQs. Offer staff support for submissions.
            Celebrate milestones publicly to encourage participation.
          </p>

          <blockquote className="mt-4">
            <p className="mb-0">“When volunteers know the path, grants follow.”</p>
          </blockquote>
        </article>
      </div>
    </div>
  );
}