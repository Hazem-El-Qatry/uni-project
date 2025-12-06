import React from "react";
import { NavLink } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer mt-auto">
      <div className="container py-5">
        <div className="row g-4 align-items-start">
          <div className="col-md-5">
            <div className="footer-brand fw-bold text-uppercase mb-3">
              <span className="brand-dot">NPO</span>Info
            </div>
            <p className="footer-text">
              NPOInfo is a data enrichment service, focused specifically on
              employer appends. We are designed to improve your employer data to
              drive efficiency and revenue for your workplace giving strategy.
            </p>
          </div>
          <div className="col-md-3">
            <h6 className="footer-heading">Sitemap</h6>
            <ul className="list-unstyled footer-links">
              <li>
                <NavLink to="/" className="footer-link">
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/services" className="footer-link">
                  Services
                </NavLink>
              </li>
              <li>
                <NavLink to="/industries" className="footer-link">
                  Industries
                </NavLink>
              </li>
              <li>
                <NavLink to="/resources" className="footer-link">
                  Resources
                </NavLink>
              </li>
            </ul>
          </div>
          <div className="col-md-4">
            <h6 className="footer-heading">Our Blog</h6>
            <ul className="list-unstyled footer-links">
              <li>
                <a className="footer-link" href="/resources#blog-auction-items">
                  Tips & Ideas: Best Auction Items for Nonprofits
                </a>
              </li>
              <li>
                <a
                  className="footer-link"
                  href="/resources#blog-socially-responsible"
                >
                  Do Donors Work For Socially Responsible Companies?
                </a>
              </li>
              <li>
                <a className="footer-link" href="/resources#blog-vto-guide">
                  Volunteer Time Off Programs: VTO Guide
                </a>
              </li>
              <li>
                <a
                  className="footer-link"
                  href="/resources#blog-volunteer-grants"
                >
                  Volunteer Grants For Fundraisers
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
