import React from 'react';
import { Link } from 'react-router-dom';
import ScrollReveal from '../../components/ScrollReveal';
import DecorativeImage from '../../components/DecorativeImage';
import './CleaningPages.css';

export default function Cleaning() {
  const subServices = [
    {
      title: 'Window Cleaning',
      desc: 'High-rise rope access, water-fed pole exterior cleaning, and interior commercial glazing maintenance.',
      link: '/services/cleaning/window-cleaning',
      index: 65
    },
    {
      title: 'Enhanced Deep Cleaning',
      desc: 'Full sanitization, bacterial infection control, post-construction dust removals, and intensive floor-to-ceiling disinfection.',
      link: '/services/cleaning/deep-cleaning',
      index: 66
    },
    {
      title: 'Janitorial Services',
      desc: 'Daily office cleaning, washroom hygiene, waste management, recycling, and daytime caretaker support.',
      link: '/services/cleaning/janitorial',
      index: 67
    },
    {
      title: 'Floor Cleaning',
      desc: 'Professional carpet hot-water extraction, tile scrubbing, stone grinding, strip-and-seal polishing, and maintenance.',
      link: '/services/cleaning/floor-cleaning',
      index: 68
    }
  ];

  const standards = [
    'COSHH Compliant (Control of Substances Hazardous to Health)',
    'Fully Vetted, Insured, and Background-Checked Staff',
    'Eco-Friendly, Non-Toxic Cleaning Chemicals Available',
    'ISO 9001 & ISO 14001 Standards Adhered To',
    'RAMS (Risk Assessments & Method Statements) Provided',
    'Color-Coded Cleaning Systems to Prevent Cross-Contamination'
  ];

  const galleryItems = [
    { title: 'Commercial Office Janitorial', index: 69 },
    { title: 'Window Cleaning Rope Access', index: 70 },
    { title: 'Surgical Room Sanitization', index: 71 },
    { title: 'Industrial Floor Polishing', index: 72 },
    { title: 'Post-Construction Deep Clean', index: 73 },
    { title: 'Eco-Friendly Office Cleaning', index: 74 }
  ];

  return (
    <div className="cleaning-pages">
      {/* Sector Hero */}
      <header className="sector-hero-section section">
        <div className="container hero-grid">
          <div className="hero-content">
            <ScrollReveal>
              <span className="section-tag">Sectors We Serve</span>
              <h1 className="hero-title">Cleaning Services</h1>
              <h3 className="hero-subtitle">Bespoke sanitization, window washing, and janitorial management.</h3>
              <p className="hero-text">
                At Landsdown, we recognize that effective cleaning management plays a critical role in upholding quality standards, supporting day-to-day operations, and ensuring a safe, well-maintained environment. We provide vetted personnel and full-service agreements for offices, hospitals, construction sites, and retail centres across the United Kingdom.
              </p>
              <div className="hero-actions">
                <a href="#services-list" className="btn btn-primary">Our Services</a>
                <Link to="/contact" className="btn btn-secondary">Request Quote</Link>
              </div>
            </ScrollReveal>
          </div>
          <div className="hero-visual">
            <ScrollReveal delay={200}>
              <div className="hero-image-wrapper">
                <DecorativeImage category="cleaning" title="Commercial Cleaning" index={109} aspectRatio="4/3" />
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
              <span className="section-tag">Cleaning Divisions</span>
              <h2 className="section-title">Specialized Hygiene Solutions</h2>
            </ScrollReveal>
          </div>
          
          <div className="sector-services-grid">
            {subServices.map((service, idx) => (
              <ScrollReveal key={idx} delay={idx * 100}>
                <div className="card sub-service-card">
                  <div className="sub-service-image">
                    <DecorativeImage category="cleaning" title={service.title} index={service.index} aspectRatio="16/10" />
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

      {/* Standards & Environmental checklist */}
      <section className="benefits-section section">
        <div className="container benefits-grid">
          <div className="benefits-info">
            <ScrollReveal>
              <span className="section-tag">Standards & Safety</span>
              <h2 className="section-title">Rigid Cleaning Standards</h2>
              <p className="benefits-intro-text">
                Every team we deploy is equipped with high-performance tools, trained in color-coded hygiene systems, and supervised to deliver consistent cleaning results.
              </p>
              <ul className="benefits-checklist">
                {standards.map((stand, idx) => (
                  <li key={idx}>
                    <svg className="check-icon" width="16" height="12" viewBox="0 0 16 12" fill="none"><path d="M1 6l4.5 4.5L15 1.5" stroke="var(--success-color)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    <span>{stand}</span>
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          </div>
          
          <div className="benefits-visual">
            <ScrollReveal delay={200}>
              <DecorativeImage category="cleaning" title="Chemical Safety COSHH" index={110} aspectRatio="1/1" />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Image Gallery (6 images) */}
      <section className="gallery-section section">
        <div className="container">
          <div className="section-header text-center">
            <ScrollReveal>
              <span className="section-tag">Hygiene Records</span>
              <h2 className="section-title">Featured Cleaning Projects</h2>
            </ScrollReveal>
          </div>
          
          <div className="project-gallery-grid">
            {galleryItems.map((item, idx) => (
              <ScrollReveal key={idx} delay={idx * 100}>
                <div className="gallery-card card">
                  <div className="gallery-image">
                    <DecorativeImage category="cleaning" title={item.title} index={item.index} aspectRatio="4/3" />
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
              <span className="section-tag">Book Site Audit</span>
              <h2 className="cta-heading">Need Professional Cleaning Services?</h2>
              <p className="cta-paragraph">
                Contact our cleaning operations team to request site audits, customize cleaning specifications, and hire vetted janitors.
              </p>
              <div className="cta-actions">
                <Link to="/contact" className="btn btn-primary">Request Audit</Link>
                <Link to="/contact?book=true" className="btn btn-secondary">Request Call</Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
