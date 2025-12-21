import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Services from "./pages/Services.jsx";
import Industries from "./pages/Industries.jsx";
import Resources from "./pages/Resources.jsx";
import Process from "./pages/Process.jsx";
import Contact from "./pages/Contact.jsx";
import BlogAuctionItems from "./pages/BlogAuctionItems.jsx";
import BlogSociallyResponsible from "./pages/BlogSociallyResponsible.jsx";
import BlogVtoGuide from "./pages/BlogVtoGuide.jsx";
import BlogVolunteerGrants from "./pages/BlogVolunteerGrants.jsx";
import BlogDynamic from "./pages/BlogDynamic.jsx";
import Login from "./pages/Login.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";

export default function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      <main className="flex-grow-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/process" element={<Process />} />
          <Route path="/contact" element={<Contact />} />
          {/* Blog detail routes */}
          <Route path="/resources/auction-items" element={<BlogAuctionItems />} />
          <Route path="/resources/socially-responsible-companies" element={<BlogSociallyResponsible />} />
          <Route path="/resources/vto-guide" element={<BlogVtoGuide />} />
          <Route path="/resources/volunteer-grants" element={<BlogVolunteerGrants />} />
          <Route path="/resources/blog/:ref" element={<BlogDynamic />} />
          {/* Auth and Admin */}
          <Route path="/login" element={<Login />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
