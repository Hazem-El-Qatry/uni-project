import React from "react";
import { Link } from "react-router-dom";

export default function Services() {
  return (
    <div className="services-page">
      <section className="services-hero">
        <div className="container-fluid text-center services-hero-content">
          <h1 className="services-hero-title">
            Use Employment Data to Grow Revenue
          </h1>
          <Link to="/contact" className="btn btn-warning mt-3">
            Get a quote!
          </Link>
        </div>
      </section>

      <section className="services-detail">
        <div className="container py-5">
          <div className="text-center">
            <h2 className="section-title mb-2">Employer Appends</h2>
            <div className="ornament">
              <span>👥</span>
            </div>
          </div>
          <div className="row align-items-center g-5 mt-4">
            <div className="col-md-5">
              <img
                className="img-fluid rounded-4 shadow services-img"
                src="/assets/background.jpg"
                alt="employer appends"
              />
            </div>
            <div className="col-md-7">
              <h4 className="fw-bold mt-3">
                Why should you request an employer append?
              </h4>
              <p className="mt-3">
                Knowing where your donors work is invaluable. Whether you’re
                interested in increasing your corporate matching gift revenue or
                looking to source new corporate relationships, employer appends
                are a necessary first step. Using our proprietary screening and
                identification methods, we append employer information to
                individual records. That means you can easily turn employment
                insights into workplace giving communications to boost revenue
                and fuel your success.
              </p>
              <p className="text-muted fst-italic">
                Our proprietary screening method combines data from both
                publicly and privately available sources. These sources include
                public government records, SEC filings, social media profiles,
                business registrations, and a variety of other sources.
              </p>
              <Link to="/contact" className="btn btn-warning mt-3">
                Get a quote!
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
