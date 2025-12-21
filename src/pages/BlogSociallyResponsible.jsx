import React, { useEffect } from "react";
import { Link } from "react-router-dom";

export default function BlogSociallyResponsible() {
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
          <h1 className="blog-hero-title">Do Your Donors Work For Socially Responsible Companies?</h1>
          <p className="blog-meta mt-2">
            <span className="author">NPOInfo Team</span> · <time dateTime="2025-01-02">Jan 2, 2025</time>
          </p>
          <p className="lead mt-3">
            Understanding where donors work unlocks workplace giving programs like matching gifts,
            volunteer grants, and corporate sponsorships. Targeting CSR-minded companies increases
            relevance and revenue potential.
          </p>
          <figure className="blog-figure mt-3">
            <img
              className="img-fluid rounded-4 shadow"
              src="https://picsum.photos/id/1047/1200/600"
              alt="Corporate social responsibility"
            />
            <figcaption className="text-muted small mt-2">CSR programs can amplify donor impact.</figcaption>
          </figure>
        </header>

        <article className="blog-content mt-4">
          <h2>Why It Matters</h2>
          <ul>
            <li>Identify companies with strong CSR commitments and matching policies.</li>
            <li>Tailor appeals to align with employer programs and values.</li>
            <li>Build relationships for sponsorships and in-kind support.</li>
          </ul>

          <h3 className="mt-4">How to Act on Employer Data</h3>
          <p>
            Use employer appends to segment donors by workplace. Share employer-specific instructions
            for submitting matches or volunteer grants, and report impact back to supporters and companies.
          </p>

          <blockquote className="mt-4">
            <p className="mb-0">
              “Employment insights transform generic appeals into highly relevant engagement.”
            </p>
          </blockquote>
        </article>
      </div>
    </div>
  );
}