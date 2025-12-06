import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="home-page">
      <section className="hero">
        <div className="container-fluid text-center text-dark py-5 hero-content">
          <h1 className="hero-title">
            Boost Workplace Giving Revenue
            <br />
            with Employer Appends
          </h1>
          <p className="hero-sub mt-3">
            Accurate employment data to connect supporters with matching gifts,
            volunteer grants, and other revenue-driving opportunities.
          </p>
          <div className="mt-4 d-flex justify-content-center gap-3">
            <Link to="/services" className="btn btn-warning">
              See Services
            </Link>
            <Link to="/contact" className="btn btn-outline-dark">
              Get a Quote
            </Link>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="container-fluid">
          <div className="row g-0">
            <div className="col-md-4">
              <div className="feature-card feature-1">
                <h5>Accurate</h5>
                <p>
                  High-confidence employer matches for fundraising built on data
                  you can trust.
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="feature-card feature-2">
                <h5>Focused</h5>
                <p>
                  We focus exclusively on employer appends so we deliver
                  actionable, accurate data.
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="feature-card feature-3">
                <h5>Thorough</h5>
                <p>
                  Experts that leave no stone unturned so you can activate every
                  opportunity.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="fit">
        <div className="container-fluid text-center py-5">
          <h2 className="section-title">
            Is NPO Info Right for Your Organization?
          </h2>
          <div className="ornament">
            <span>🤝</span>
          </div>
          <p className="text-muted">
            We validate fit before engagement to ensure you get value from
            employer appends.
          </p>
          <div className="row mt-4 g-4 justify-content-center">
            <div className="col-md-3">
              <img
                className="img-fluid rounded-circle shadow"
                src="https://picsum.photos/id/1011/600/600"
                alt="workplace"
              />
              <div className="mt-2 fw-semibold">Nonprofit</div>
            </div>
            <div className="col-md-3">
              <img
                className="img-fluid rounded-circle shadow"
                src="https://picsum.photos/id/1015/600/600"
                alt="fundraising"
              />
              <div className="mt-2 fw-semibold">Education</div>
            </div>
          </div>
          <Link to="/industries" className="btn btn-warning mt-4">
            Learn More About the Industries We Serve
          </Link>
        </div>
      </section>

      <section className="process">
        <div className="container-fluid py-5">
          <h2 className="section-title text-center">
            How Do Our Employer Appends Work?
          </h2>
          <div className="process-ornament"></div>
          <div className="process-list mt-4">
            <div className="process-item">
              <span className="big-number">1</span>
              <div className="diamond">
                <h5>Get a Quote</h5>
                <p>
                  We review your requested appends and anticipated record count,
                  then provide a transparent quote.
                </p>
              </div>
            </div>
            <div className="process-item">
              <span className="big-number">2</span>
              <div className="diamond">
                <h5>Upload Your Records</h5>
                <p>
                  Securely send constituent records with required fields. More
                  complete data yields better matches.
                </p>
              </div>
            </div>
            <div className="process-item">
              <span className="big-number">3</span>
              <div className="diamond">
                <h5>Receive Your Appends</h5>
                <p>
                  We deliver employer appends and consult on activation using
                  your workplace giving tools.
                </p>
              </div>
            </div>
            <div className="process-item">
              <span className="big-number">4</span>
              <div className="diamond">
                <h5>Keep Your Insights Fresh</h5>
                <p>
                  We maintain an ongoing relationship to keep employment data
                  updated as constituents change jobs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-banner">
        <div className="container-fluid text-center text-white py-5">
          <h3>
            Let’s Kick Off Your Employer Append and Workplace Giving Journey
          </h3>
          <Link to="/contact" className="btn btn-warning mt-3">
            Get a Quote
          </Link>
        </div>
      </section>
    </div>
  );
}
