import React from "react";
import { Link } from "react-router-dom";

export default function Industries() {
  return (
    <div className="industries-page">
      <section className="industries-hero">
        <div className="container-fluid text-center industries-hero-content">
          <h1 className="industries-hero-title">
            Top-Notch Employer Appends for Nonprofits and Schools
          </h1>
          <Link to="/contact" className="btn btn-warning mt-3">
            Get a Quote!
          </Link>
        </div>
      </section>

      <section className="industries-detail">
        <div className="container py-5">
          <div className="row align-items-center g-5">
            <div className="col-md-5">
              <img
                className="img-fluid shadow industries-circle"
                src="https://npoinfo.com/wp-content/uploads/2021/09/nonprofit.png"
                alt="nonprofits"
              />
            </div>
            <div className="col-md-7">
              <h3 className="fw-bold text-warning">Nonprofits</h3>
              <p className="mt-2">
                Is your organization a 501(c)(3) that gets most of your funding
                from individual donors? If so, you might be missing out on
                employment data so that you can uncover more workplace giving
                opportunities.
              </p>
              <p>
                Employer appends ensure that you can turn supporters into
                workplace giving participants for even more revenue growth.
              </p>
            </div>
          </div>

          <div className="row align-items-center g-5 mt-5">
            <div className="col-md-5">
              <img
                className="img-fluid shadow industries-circle"
                src="https://npoinfo.com/wp-content/uploads/2021/09/schools.png"
                alt="education"
              />
            </div>
            <div className="col-md-7">
              <h3 className="fw-bold text-warning">Educational Institutions</h3>
              <p className="mt-2">
                With many of your alumni working for companies that offer
                workplace giving programs, it’s critical for you to know where
                those alumni work so that you can connect them to their
                eligibility.
              </p>
              <p>
                Employment appends for alumni often have among the highest
                accuracy of all constituent groups. That’s because there are a
                few key data points that your organization is almost certainly
                able to provide upfront to secure better matches. That means you
                can reach out about matching gift, payroll giving, and volunteer
                grant eligibility with more confidence.
              </p>
            </div>
          </div>

          <div className="text-center mt-4">
            <Link to="/contact" className="btn btn-warning">
              Get a Quote!
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
