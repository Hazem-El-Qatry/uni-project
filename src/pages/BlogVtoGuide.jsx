import React, { useEffect } from "react";
import { Link } from "react-router-dom";

export default function BlogVtoGuide() {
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
          <h1 className="blog-hero-title">Volunteer Time Off Programs: A Smart Nonprofit’s VTO Guide</h1>
          <p className="blog-meta mt-2">
            <span className="author">NPOInfo Team</span> · <time dateTime="2025-01-03">Jan 3, 2025</time>
          </p>
          <p className="lead mt-3">
            VTO encourages employees to give back while companies support causes with paid volunteer hours.
            Nonprofits can tap into VTO by making volunteer opportunities accessible and employer-friendly.
          </p>
          <figure className="blog-figure mt-3">
            <img
              className="img-fluid rounded-4 shadow"
              src="https://picsum.photos/id/1005/1200/600"
              alt="Volunteer Time Off guide"
            />
            <figcaption className="text-muted small mt-2">Employee-led volunteering can expand your impact.</figcaption>
          </figure>
        </header>

        <article className="blog-content mt-4">
          <h2>Keys to Success</h2>
          <ul>
            <li>Offer flexible, team-based volunteer opportunities.</li>
            <li>Provide employer verification forms and tracking options.</li>
            <li>Share impact metrics to help employees advocate internally.</li>
          </ul>

          <h3 className="mt-4">Make Participation Easy</h3>
          <p>
            Publish clear steps for employees to request VTO, log hours, and submit verification.
            Partner with CSR teams to co-promote events and recognize volunteer achievements.
          </p>

          <blockquote className="mt-4">
            <p className="mb-0">“Lower friction, increase participation, and celebrate volunteer impact.”</p>
          </blockquote>
        </article>
      </div>
    </div>
  );
}