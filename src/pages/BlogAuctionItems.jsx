import React, { useEffect } from "react";
import { Link } from "react-router-dom";

export default function BlogAuctionItems() {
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
          <h1 className="blog-hero-title">Tips & Ideas: Solicit the Best Auction Items for Nonprofits</h1>
          <p className="blog-meta mt-2">
            <span className="author">NPOInfo Team</span> · <time dateTime="2025-01-01">Jan 1, 2025</time>
          </p>
          <p className="lead mt-3">
            Hosting an auction can be a powerful way to raise funds and engage supporters.
            The key to success starts with curating compelling items that resonate with your audience
            and encourage competitive bidding.
          </p>
          <figure className="blog-figure mt-3">
            <img
              className="img-fluid rounded-4 shadow"
              src="https://picsum.photos/id/1050/1200/600"
              alt="Auction items for nonprofits"
            />
            <figcaption className="text-muted small mt-2">Well-curated items boost bidding and revenue.</figcaption>
          </figure>
        </header>

        <article className="blog-content mt-4">
          <h2>Ideas to Get Started</h2>
          <ul>
            <li>Experiences (behind-the-scenes tours, chef dinners, adventure packages)</li>
            <li>Local business bundles (spa, gym, boutique, coffee shop gift cards)</li>
            <li>Unique memorabilia (signed items, premium collectibles)</li>
            <li>Donor-hosted offerings (vacation homes, lessons, services)</li>
          </ul>

          <h3 className="mt-4">Presentation Matters</h3>
          <p>
            Pair items with clear, enticing descriptions and professional photos to maximize appeal.
            Highlight how proceeds support your mission and consider themes to keep your catalog cohesive.
          </p>

          <blockquote className="mt-4">
            <p className="mb-0">
              “Make giving irresistible by showcasing impact alongside every auction item.”
            </p>
          </blockquote>
        </article>
      </div>
    </div>
  );
}