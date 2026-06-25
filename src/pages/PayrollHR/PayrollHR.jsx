import React from 'react';
import { Link } from 'react-router-dom';
import ScrollReveal from '../../components/ScrollReveal';
import DecorativeImage from '../../components/DecorativeImage';
import './PayrollHRPages.css';

export default function PayrollHR() {
  const subServices = [
    {
      title: 'Payroll Services',
      desc: 'Complete payroll administration, HMRC real-time submissions, tax deductions, and auto-enrolment pension logs.',
      link: '/services/payroll-hr/services',
      index: 41
    },
    {
      title: 'Payroll & Accountants',
      desc: 'Year-end financial audits, ledger integrations, tax planning, and corporate compliance consulting.',
      link: '/services/payroll-hr/accountants',
      index: 42
    },
    {
      title: 'Payroll for Education',
      desc: 'Bespoke teacher payroll solutions, pension returns (TPS), local authority reporting, and academy compliance.',
      link: '/services/payroll-hr/education',
      index: 43
    }
  ];

  const features = [
    { title: 'HMRC Compliance', desc: 'Real-time payroll reporting (RTI), tax code updates, and complete National Insurance documentation.' },
    { title: 'Auto-Enrolment Pensions', desc: 'Assistance with Nest, People\'s Pension, and Teachers\' Pension schemes, handling calculations and opt-outs.' },
    { title: 'Secure Employee Portals', desc: 'Secure cloud hosting for digital payslips, P60 forms, P45 forms, and annual tax statements.' }
  ];

  const galleryItems = [
    { title: 'RTI Submission Log', index: 44 },
    { title: 'Pension Audit File', index: 45 },
    { title: 'HMRC Compliance Check', index: 46 },
    { title: 'School Payroll Audit', index: 47 },
    { title: 'Cloud Payslip Interface', index: 48 },
    { title: 'Year-End Tax Planning', index: 49 }
  ];

  return (
    <div className="payroll-hr-pages">
      {/* Sector Hero */}
      <header className="sector-hero-section section">
        <div className="container hero-grid">
          <div className="hero-content">
            <ScrollReveal>
              <span className="section-tag">Sectors We Serve</span>
              <h1 className="hero-title">Payroll & HR Solutions</h1>
              <h3 className="hero-subtitle">Accurate, compliant, and stress-free payroll management.</h3>
              <p className="hero-text">
                At Landsdown, we handle the administrative complexities of payroll and HR processing so you can focus on core business growth. From basic payslip operations and auto-enrolment pensions to local authority compliance and education-sector pension audits, our team handles details with precision.
              </p>
              <div className="hero-actions">
                <a href="#services-list" className="btn btn-primary">Our Services</a>
                <Link to="/contact" className="btn btn-secondary">Request Call</Link>
              </div>
            </ScrollReveal>
          </div>
          <div className="hero-visual">
            <ScrollReveal delay={200}>
              <div className="hero-image-wrapper">
                <DecorativeImage category="hr" title="Payroll Operations" index={107} aspectRatio="4/3" />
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
              <span className="section-tag">Payroll Divisions</span>
              <h2 className="section-title">Specialized Administrative Solutions</h2>
            </ScrollReveal>
          </div>
          
          <div className="sector-services-grid">
            {subServices.map((service, idx) => (
              <ScrollReveal key={idx} delay={idx * 100}>
                <div className="card sub-service-card">
                  <div className="sub-service-image">
                    <DecorativeImage category="hr" title={service.title} index={service.index} aspectRatio="16/10" />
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

      {/* Compliance Focus features */}
      <section className="compliance-features-section section">
        <div className="container">
          <div className="section-header">
            <ScrollReveal>
              <span className="section-tag">Security & Compliance</span>
              <h2 className="section-title">Professional Administration Standards</h2>
            </ScrollReveal>
          </div>
          
          <div className="compliance-features-grid">
            {features.map((feat, idx) => (
              <ScrollReveal key={idx} delay={idx * 100}>
                <div className="card compliance-card">
                  <h3 className="compliance-card-title">{feat.title}</h3>
                  <p className="compliance-card-desc">{feat.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Image Gallery (6 images) */}
      <section className="gallery-section section">
        <div className="container">
          <div className="section-header text-center">
            <ScrollReveal>
              <span className="section-tag">Records & Audits</span>
              <h2 className="section-title">Payroll Operations Gallery</h2>
            </ScrollReveal>
          </div>
          
          <div className="project-gallery-grid">
            {galleryItems.map((item, idx) => (
              <ScrollReveal key={idx} delay={idx * 100}>
                <div className="gallery-card card">
                  <div className="gallery-image">
                    <DecorativeImage category="hr" title={item.title} index={item.index} aspectRatio="4/3" />
                  </div>
                  <div className="gallery-info">
                    <h4>{item.title}</h4>
                    <span className="gallery-loc">HMRC Compliant</span>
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
              <span className="section-tag">Consult Our Payroll Bureau</span>
              <h2 className="cta-heading">Ready to Simplify Your Payroll Auditing?</h2>
              <p className="cta-paragraph">
                Get in touch with our certified accountants for secure payroll processing, employee onboarding support, and HMRC compliance surveys.
              </p>
              <div className="cta-actions">
                <Link to="/contact" className="btn btn-primary">Contact Us</Link>
                <Link to="/contact?book=true" className="btn btn-secondary">Request Consultation</Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
