import React from 'react';
import { Link } from 'react-router-dom';
import ScrollReveal from '../../components/ScrollReveal';
import DecorativeImage from '../../components/DecorativeImage';
import './ConstructionPages.css';

export default function Construction() {
  const subServices = [
    {
      title: 'General Contracting',
      desc: 'Residential and commercial builds with full site management, budget control, and safe, timely project execution.',
      link: '/services/construction/general-contracting',
      index: 11
    },
    {
      title: 'Construction Consultant',
      desc: 'Expert feasibility studies, cost estimations, planning permissions, risk assessment, and regulatory compliance.',
      link: '/services/construction/consultant',
      index: 12
    },
    {
      title: 'House Renovation',
      desc: 'Premium kitchen and bathroom renovations, extensions, structural alterations, and high-end modernizations.',
      link: '/services/construction/house-renovation',
      index: 13
    },
    {
      title: 'Metal Roofing',
      desc: 'Industrial and residential roofing services including installation, scheduled maintenance, and precision repairs.',
      link: '/services/construction/metal-roofing',
      index: 14
    }
  ];

  const benefits = [
    'Fully Accreditated (CHAS, SMAS, SafeContractor approved)',
    'Directly Employed & Highly Skilled Tradespeople',
    'Comprehensive Public and Employer Liability Insurance',
    'Dedicated Project Managers & Real-Time Reporting Tools',
    'Strict Adherence to UK Health & Safety Regulations',
    'Fixed Price Estimates & Transparent Cost Trackers'
  ];

  const galleryItems = [
    { title: 'Commercial Office Build', index: 15 },
    { title: 'Luxury House Extension', index: 16 },
    { title: 'Industrial Metal Roof Repair', index: 17 },
    { title: 'Structural Consultancy Survey', index: 18 },
    { title: 'Kitchen Modernization project', index: 19 },
    { title: 'Retail Site Fit-Out', index: 20 }
  ];

  return (
    <div className="construction-pages">
      {/* Sector Hero */}
      <header className="sector-hero-section section">
        <div className="container hero-grid">
          <div className="hero-content">
            <ScrollReveal>
              <span className="section-tag">Sectors We Serve</span>
              <h1 className="hero-title">Construction Services</h1>
              <h3 className="hero-subtitle">Quality, safety, and reliability delivered across the UK.</h3>
              <p className="hero-text">
                As a trusted main contractor and supplier of skilled tradespeople, Landsdown Construction focuses on delivering exceptional project execution. We work closely with developers, commercial property owners, and homeowners to complete projects safely, on budget, and to the highest standards.
              </p>
              <div className="hero-actions">
                <a href="#services-list" className="btn btn-primary">Our Specialties</a>
                <Link to="/contact" className="btn btn-secondary">Request Consultation</Link>
              </div>
            </ScrollReveal>
          </div>
          <div className="hero-visual">
            <ScrollReveal delay={200}>
              <div className="hero-image-wrapper">
                <DecorativeImage category="construction" title="Landsdown Construction" index={105} aspectRatio="4/3" />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </header>

      {/* Services List / Subpages Grid */}
      <section className="sector-services-section section" id="services-list">
        <div className="container">
          <div className="section-header text-center">
            <ScrollReveal>
              <span className="section-tag">Construction Divisions</span>
              <h2 className="section-title">Our Specialized Sub-Services</h2>
            </ScrollReveal>
          </div>
          
          <div className="sector-services-grid">
            {subServices.map((service, idx) => (
              <ScrollReveal key={idx} delay={idx * 100}>
                <div className="card sub-service-card">
                  <div className="sub-service-image">
                    <DecorativeImage category="construction" title={service.title} index={service.index} aspectRatio="16/10" />
                  </div>
                  <div className="sub-service-content">
                    <h3 className="sub-service-title">{service.title}</h3>
                    <p className="sub-service-desc">{service.desc}</p>
                    <Link to={service.link} className="btn btn-outline-gold">View Details</Link>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits & Trust section */}
      <section className="benefits-section section">
        <div className="container benefits-grid">
          <div className="benefits-info">
            <ScrollReveal>
              <span className="section-tag">Standards & Safety</span>
              <h2 className="section-title">Why Partner with Our Construction Team?</h2>
              <p className="benefits-intro-text">
                Whether you need a complete main contracting solution or a reliable supply of qualified tradespeople for subcontracting, Landsdown Construction ensures your project remains fully compliant.
              </p>
              <ul className="benefits-checklist">
                {benefits.map((benefit, idx) => (
                  <li key={idx}>
                    <svg className="check-icon" width="16" height="12" viewBox="0 0 16 12" fill="none"><path d="M1 6l4.5 4.5L15 1.5" stroke="var(--primary-color)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          </div>
          
          <div className="benefits-visual">
            <ScrollReveal delay={200}>
              <DecorativeImage category="construction" title="Safety Certification" index={106} aspectRatio="1/1" />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Project Gallery (6 images) */}
      <section className="gallery-section section">
        <div className="container">
          <div className="section-header text-center">
            <ScrollReveal>
              <span className="section-tag">Showcase</span>
              <h2 className="section-title">Featured Project Gallery</h2>
            </ScrollReveal>
          </div>
          
          <div className="project-gallery-grid">
            {galleryItems.map((item, idx) => (
              <ScrollReveal key={idx} delay={idx * 100}>
                <div className="gallery-card card">
                  <div className="gallery-image">
                    <DecorativeImage category="construction" title={item.title} index={item.index} aspectRatio="4/3" />
                  </div>
                  <div className="gallery-info">
                    <h4>{item.title}</h4>
                    <span className="gallery-loc">United Kingdom</span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-banner-section section">
        <div className="container">
          <ScrollReveal className="cta-wrapper card">
            <div className="cta-overlay-pattern"></div>
            <div className="cta-content">
              <span className="section-tag">Get a Fast Estimate</span>
              <h2 className="cta-heading">Ready to Plan Your Next Project?</h2>
              <p className="cta-paragraph">
                Get in touch with our construction consultants for cost estimates, feasibility reviews, and certified contractor dispatch.
              </p>
              <div className="cta-actions">
                <Link to="/contact" className="btn btn-primary">Contact Us</Link>
                <Link to="/contact?book=true" className="btn btn-secondary">Request Call</Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
