import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Resources() {
  const [dynBlogs, setDynBlogs] = useState([]);
  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch("/server/api/blogs_list.php", { credentials: "include" });
        const data = await res.json();
        setDynBlogs(Array.isArray(data.blogs) ? data.blogs : []);
      } catch (err) {
        setDynBlogs([]);
      }
    };
    load();
  }, []);

  // Ensure newly loaded dynamic cards are observed for reveal animation
  useEffect(() => {
    const elements = document.querySelectorAll(
      ".resources-blogs .reveal:not(.show)"
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("show");
          }
        });
      },
      { threshold: 0.15 }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [dynBlogs]);

  return (
    <div className="resources-page">
      <section className="resources-hero">
        <div className="container-fluid text-center resources-hero-content">
          <h1 className="resources-hero-title">
            Employer Append Guides & Resources
          </h1>
          <Link to="/contact" className="btn btn-warning mt-3">
            Get a Quote!
          </Link>
        </div>
      </section>

      <section className="resources-blogs">
        <div className="container py-5">
          <h2 className="section-title text-center">
            Check out our latest blog posts!
          </h2>
          <div className="ornament d-flex justify-content-center mt-2 mb-4">
            <span>📰</span>
          </div>
          <div className="row g-5">
            <div className="col-md-6">
              <div id="blog-auction-items" className="blog-card reveal">
                <img
                  className="img-fluid blog-img"
                  src="https://picsum.photos/id/1050/1200/600"
                  alt="blog"
                />
                <h5 className="blog-title mt-3">
                  Tips & Ideas: Solicit the Best Auction Items for Nonprofits
                </h5>
                <Link to="/resources/auction-items" className="btn btn-warning mt-2 btn-blog">
                  Read The Blog
                </Link>
              </div>
            </div>
            <div className="col-md-6">
              <div id="blog-socially-responsible" className="blog-card reveal">
                <img
                  className="img-fluid blog-img"
                  src="https://picsum.photos/id/1047/1200/600"
                  alt="blog"
                />
                <h5 className="blog-title mt-3">
                  Do Your Donors Work For Socially Responsible Companies?
                </h5>
                <Link to="/resources/socially-responsible-companies" className="btn btn-warning mt-2 btn-blog">
                  Read The Blog
                </Link>
              </div>
            </div>
            <div className="col-md-6">
              <div id="blog-vto-guide" className="blog-card reveal">
                <img
                  className="img-fluid blog-img"
                  src="https://picsum.photos/id/1005/1200/600"
                  alt="blog"
                />
                <h5 className="blog-title mt-3">
                  Volunteer Time Off Programs: A Smart Nonprofit’s VTO Guide
                </h5>
                <Link to="/resources/vto-guide" className="btn btn-warning mt-2 btn-blog">
                  Read The Blog
                </Link>
              </div>
            </div>
            <div className="col-md-6">
              <div id="blog-volunteer-grants" className="blog-card reveal">
                <img
                  className="img-fluid blog-img"
                  src="https://picsum.photos/id/1035/1200/600"
                  alt="blog"
                />
                <h5 className="blog-title mt-3">
                  A Complete Look at Volunteer Grants For Fundraisers
                </h5>
                <Link to="/resources/volunteer-grants" className="btn btn-warning mt-2 btn-blog">
                  Read The Blog
                </Link>
              </div>
            </div>

            {/* dynamic blogs from admin */}
            {dynBlogs.map((b) => (
              <div className="col-md-6" key={b.id}>
                <div className="blog-card reveal">
                  <img
                    className="img-fluid blog-img"
                    src={b.image_url || "https://picsum.photos/id/1015/1200/600"}
                    alt={b.title}
                  />
                  <h5 className="blog-title mt-3">{b.title}</h5>
                  <Link to={`/resources/blog/${b.slug || b.id}`} className="btn btn-warning mt-2 btn-blog">
                    Read The Blog
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
