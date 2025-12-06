import React, { useState } from "react";
import axios from "axios";

export default function Contact() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    workEmail: "",
    orgName: "",
    jobTitle: "",
  });
  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Submitting...");
    try {
      const payload = {
        name: `${form.firstName} ${form.lastName}`.trim(),
        email: form.workEmail,
        phone: "",
        message: `Organization: ${form.orgName}\nJob Title: ${form.jobTitle}`,
      };
      const res = await axios.post("/server/api/submit_contact.php", payload);
      setStatus(res.data?.message || "Submitted");
      setForm({
        firstName: "",
        lastName: "",
        workEmail: "",
        orgName: "",
        jobTitle: "",
      });
    } catch (err) {
      setStatus("Submission failed");
    }
  };

  return (
    <div className="quote-page">
      <section className="quote-hero">
        <div className="container-fluid text-center quote-hero-content">
          <h1 className="quote-hero-title">
            Unlock the Full Potential of Workplace Giving with an Employer
            Append
          </h1>
        </div>
      </section>

      <section className="quote-form">
        <div className="container py-5">
          <h3 className="fw-bold">Request A Quote</h3>
          <p className="text-muted">
            Fill out the form below to request a quote. We’ll need some basic
            information about your organization and your goals to generate the
            best recommendations and quote for you.
          </p>

          <form className="row g-4 mt-3" onSubmit={handleSubmit}>
            <div className="col-md-6">
              <label className="form-label">First Name*</label>
              <input
                className="form-control quote-input"
                name="firstName"
                value={form.firstName}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-6">
              <label className="form-label">Last Name*</label>
              <input
                className="form-control quote-input"
                name="lastName"
                value={form.lastName}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-12">
              <label className="form-label">Work Email Address*</label>
              <input
                type="email"
                className="form-control quote-input"
                name="workEmail"
                value={form.workEmail}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-12">
              <label className="form-label">Organization name*</label>
              <input
                className="form-control quote-input"
                name="orgName"
                value={form.orgName}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-12">
              <label className="form-label">Job title</label>
              <input
                className="form-control quote-input"
                name="jobTitle"
                value={form.jobTitle}
                onChange={handleChange}
              />
            </div>
            <div className="col-12 d-flex align-items-center gap-3">
              <button className="btn btn-navy" type="submit">
                Schedule a Call
              </button>
              {status && <span className="ms-2">{status}</span>}
            </div>
          </form>
        </div>
      </section>

      <section className="quote-banner">
        <div className="container-fluid text-center py-5"></div>
      </section>
    </div>
  );
}
