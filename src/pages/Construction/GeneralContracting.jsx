import React from 'react';
import { Link } from 'react-router-dom';
import ScrollReveal from '../../components/ScrollReveal';
import DecorativeImage from '../../components/DecorativeImage';
import './ConstructionPages.css';

export default function GeneralContracting() {
  const images = [
    { title: 'Commercial Site Management', index: 21 },
    { title: 'Residential Foundation Build', index: 22 },
    { title: 'Safety Audit Review', index: 23 },
    { title: 'Material Logistics & Handling', index: 24 },
    { title: 'Final Handover Phase', index: 25 }
  ];

  return (
    <div className="sub-service-detail-page">
      {/* Detail Banner */}
      <header className="detail-banner-section section">
        <div className="container">
          <ScrollReveal>
            <span className="section-tag"><Link to="/services/construction">Construction</Link> // Service Division</span>
            <h1 className="detail-banner-title">General Contracting</h1>
            <p className="detail-banner-subtitle">
              Residential, commercial, and structural builds delivered under rigid UK compliance standards.
            </p>
          </ScrollReveal>
        </div>
      </header>

      {/* Detailed Overview */}
      <section className="detail-content-section section">
        <div className="container detail-grid">
          <div className="detail-main-text">
            <ScrollReveal>
              <h2 className="detail-section-title">Professional Main Contractor Services</h2>
              <p>
                At Landsdown Construction, our general contracting services represent our core competency. We act as the main contractor for small-to-medium residential developments, retail fit-outs, and commercial workspace refurbishments throughout the UK. Our service spans the entire life cycle of a build, ensuring a cohesive and hassle-free project experience.
              </p>
              
              <h3 className="detail-sub-title">1. Residential & Commercial Project Delivery</h3>
              <p>
                Whether building bespoke residential homes, multi-family extensions, or commercial office refurbishments, we approach every build with strict attention to structural specifications. We directly employ experienced carpenters, bricklayers, plasterers, and electricians, giving us tight control over quality and schedule alignment.
              </p>

              <h3 className="detail-sub-title">2. Proactive Site Management & Safety</h3>
              <p>
                Every project is assigned a dedicated Site Manager who coordinates material logistics, trade scheduling, and strict adherence to the Construction Design and Management (CDM 2015) Regulations. We carry out weekly safety audits, risk assessment checks, and method statement reviews to guarantee a clean, accident-free site.
              </p>

              <h3 className="detail-sub-title">3. Comprehensive Budget Control & Planning</h3>
              <p>
                We believe in financial transparency. Our general contracting contracts are backed by clear, itemized quantity surveys. We establish milestone payments, compile detailed cost logs, and handle subcontractor payments, giving you absolute cost visibility from pre-construction to final handover.
              </p>
              
              <div className="detail-actions">
                <Link to="/contact" className="btn btn-primary">Hire Our Contracting Team</Link>
                <Link to="/services/construction" className="btn btn-secondary">Back to Construction</Link>
              </div>
            </ScrollReveal>
          </div>

          <div className="detail-visual-collage">
            <ScrollReveal delay={200}>
              <h3 className="collage-header-title">Technical Operations Documentation</h3>
              <p className="collage-header-desc">Visual summaries representing site layouts, compliance standards, and materials log.</p>
              <div className="collage-grid-5">
                {images.map((img, idx) => (
                  <div key={idx} className={`collage-item item-${idx + 1}`}>
                    <DecorativeImage category="construction" title={img.title} index={img.index} aspectRatio={idx === 0 ? '16/9' : '1/1'} />
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
