import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container container">
        <div className="footer-grid">

          {/* Company Bio */}
          <div className="footer-col bio-col">
            <Link to="/" className="footer-logo">
              <img src="/logo.png" alt="Landsdown Recruitment Logo" className="footer-logo-img" />
            </Link>
            <p className="footer-desc">
              From short-term staffing to permanent placements and end-to-end workforce support. Building stronger teams and flexible workforce solutions across the United Kingdom.
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-col links-col">
            <h4 className="footer-title">Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/">Homepage</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/services/construction">Our Services</Link></li>
              <li><Link to="/about">Recruitment</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="footer-col contact-col">
            <h4 className="footer-title">Contact Info</h4>
            <ul className="footer-contact-details">
              <li>
                <svg className="contact-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><path d="M22 6l-10 7L2 6" /></svg>
                <a href="mailto:info@landsdownrecruitment.com">info@landsdownrecruitment.com</a>
              </li>
              <li>
                <svg className="contact-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                <a href="tel:+441234567890">+44 123 456 7890</a>
              </li>
              <li>
                <svg className="contact-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
                <span>United Kingdom</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} Landsdown Recruitment. All Rights Reserved. Company Registered in the UK.</p>
          <div className="footer-policy-links">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <span className="footer-divider">|</span>
            <Link to="/terms-conditions">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
