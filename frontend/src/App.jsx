import React, { useLayoutEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./common/Navbar.jsx";
import Footer from "./common/Footer.jsx";
import Home from "./components/Home.jsx";
import AboutUs from "./components/AboutUs.jsx";
import Services from './components/Services.jsx';
import Contact from './components/Contact.jsx';
import Subservices from './components/Subservices.jsx';
import FAQ from './components/FAQ.jsx';
import SkilledTalent from './components/SkilledTalent.jsx';
import PrivacyPolicy from './components/PrivacyPolicy.jsx';
import Disclaimer from './components/Disclaimer.jsx';
import TermsAndConditions from './components/TermsAndConditions.jsx';
import PartnersWithUS from './components/PartnersWithUS.jsx';
import OurPartner from './components/Our Partner.jsx';
import SkilledVentures from './components/SkilledVentures.jsx';
import ResetPassword from './components/ResetPassword.jsx';
import AdminDashboard from './components/AdminDashboard.jsx';

export default function App() {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return (
    <>
      <Navbar />
      <div className="site-page">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/services" element={<Services />} />
          <Route path="/subservices/:slug" element={<Subservices />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/skilled-talent" element={<SkilledTalent />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/disclaimer" element={<Disclaimer />} />
          <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
          <Route path="/partners" element={<PartnersWithUS />} />
          <Route path="/our-partner" element={<OurPartner />} />
          <Route path="/skilled-ventures" element={<SkilledVentures />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </div>
      <Footer />
    </>
  );
}
