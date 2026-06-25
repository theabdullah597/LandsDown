import React from 'react';
import { Link } from 'react-router-dom';
import ScrollReveal from '../../components/ScrollReveal';
import DecorativeImage from '../../components/DecorativeImage';
import './FacilitiesManagement.css';

export default function FacilitiesManagement() {
  const facilitiesSpecs = [
    {
      title: 'Building Maintenance & Engineering',
      desc: 'Routine HVAC servicing, boiler inspections, electrical testing, plumbing, and general carpentry maintenance.',
      index: 95
    },
    {
      title: 'Safety & Fire Compliance',
      desc: 'Fire alarm testing, emergency lighting checks, legionella risk assessments, and building log inspections.',
      index: 96
    },
    {
      title: 'Security & Access Coordination',
      desc: 'CCTV system operations, access control cards, concierge services, and security guard shifts.',
      index: 97
    },
    {
      title: 'Utilities & Energy Management',
      desc: 'Smart metering monitoring, carbon reduction planning, lighting upgrades, and energy performance certifications.',
      index: 98
    }
  ];

  const benefits = [
    'Direct SLA (Service Level Agreements) Customized to Your Business',
    'Certified Facilities Managers (BIFM/IWFM qualified)',
    '24/7/365 Emergency Call-Out & Dispatch Service',
    'Complete Compliance Audits & Asset Condition Logs',
    'CAFM (Computer Aided Facility Management) Software Logging',
    'Consolidated Invoicing for All Property Support Services'
  ];

  const galleryItems = [
    { title: 'Commercial Boiler Maintenance', index: 99 },
    { title: 'CCTV Operations Center', index: 100 },
    { title: 'HVAC Air Handler Service', index: 101 },
    { title: 'Legionella Water Temp Test', index: 102 },
    { title: 'Electrical Distribution Board Audit', index: 103 },
    { title: 'Fire Alarm Control Panel Check', index: 104 }
  ];

  return (
    <div className="facilities-management-page">
      {/* Sector Hero */}
      <header className="sector-hero-section section">
        <div className="container hero-grid">
          <div className="hero-content">
            <ScrollReveal>
              <span className="section-tag">Sectors We Serve</span>
              <h1 className="hero-title">Facilities Management</h1>
              <h3 className="hero-subtitle">Dependable, cost-efficient, and fully compliant property support.</h3>
              <p className="hero-text">
                At Landsdown, we provide comprehensive facilities management services that support seamless business operations, ensure compliance, and maintain safe, well-presented properties. From daily building maintenance and fire safety to security coordination and carbon management, we protect your physical assets.
              </p>
              <div className="hero-actions">
                <a href="#services-list" className="btn btn-primary">Our Services</a>
                <Link to="/contact" className="btn btn-secondary">Request Consultation</Link>
              </div>
            </ScrollReveal>
          </div>
          <div className="hero-visual">
            <ScrollReveal delay={200}>
              <div className="hero-image-wrapper">
                <DecorativeImage category="facilities" title="Property Management" index={111} aspectRatio="4/3" />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </header>

      {/* Services List Grid */}
      <section className="sector-services-section section" id="services-list">
        <div className="container">
          <div className="section-header text-center">
            <ScrollReveal>
              <span className="section-tag">FM Operations</span>
              <h2 className="section-title">Our Facilities Solutions</h2>
            </ScrollReveal>
          </div>
          
          <div className="sector-services-grid">
            {facilitiesSpecs.map((service, idx) => (
              <ScrollReveal key={idx} delay={idx * 100}>
                <div className="card sub-service-card">
                  <div className="sub-service-image">
                    <DecorativeImage category="facilities" title={service.title} index={service.index} aspectRatio="16/10" />
                  </div>
                  <div className="sub-service-content">
                    <h3 className="sub-service-title">{service.title}</h3>
                    <p className="sub-service-desc">{service.desc}</p>
                    <Link to="/contact" className="btn btn-outline-gold">Inquire Now</Link>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits checklist */}
      <section className="benefits-section section">
        <div className="container benefits-grid">
          <div className="benefits-info">
            <ScrollReveal>
              <span className="section-tag">Value Proposition</span>
              <h2 className="section-title">Seamless Property Support</h2>
              <p className="benefits-intro-text">
                Outsourcing your building maintenance to Landsdown reduces operational costs and gives you complete regulatory peace of mind.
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
              <DecorativeImage category="facilities" title="IWFM Compliance" index={112} aspectRatio="1/1" />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Image Gallery (6 images) */}
      <section className="gallery-section section">
        <div className="container">
          <div className="section-header text-center">
            <ScrollReveal>
              <span className="section-tag">Operations Files</span>
              <h2 className="section-title">Facilities Gallery</h2>
            </ScrollReveal>
          </div>
          
          <div className="project-gallery-grid">
            {galleryItems.map((item, idx) => (
              <ScrollReveal key={idx} delay={idx * 100}>
                <div className="gallery-card card">
                  <div className="gallery-image">
                    <DecorativeImage category="facilities" title={item.title} index={item.index} aspectRatio="4/3" />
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
              <span className="section-tag">Property Audit</span>
              <h2 className="cta-heading">Ready to Secure Your Building Compliance?</h2>
              <p className="cta-paragraph">
                Contact our facilities managers to request safety surveys, energy reviews, or schedule preventative maintenance.
              </p>
              <div className="cta-actions">
                <Link to="/contact" className="btn btn-primary">Contact Us</Link>
                <Link to="/contact?book=true" className="btn btn-secondary">Book Consultation</Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
