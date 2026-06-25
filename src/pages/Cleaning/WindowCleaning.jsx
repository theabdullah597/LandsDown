import React from 'react';
import { Link } from 'react-router-dom';
import ScrollReveal from '../../components/ScrollReveal';
import DecorativeImage from '../../components/DecorativeImage';
import './CleaningPages.css';

export default function WindowCleaning() {
  const images = [
    { title: 'Commercial Glazing Wash', index: 75 },
    { title: 'High Rise Rope Access', index: 76 },
    { title: 'Water Fed Pole Exterior', index: 77 },
    { title: 'Cradle System Safety Audit', index: 78 },
    { title: 'Residential Atrium Polish', index: 79 }
  ];

  return (
    <div className="sub-service-detail-page">
      {/* Detail Banner */}
      <header className="detail-banner-section section">
        <div className="container">
          <ScrollReveal>
            <span className="section-tag"><Link to="/services/cleaning">Cleaning Services</Link> // Service Division</span>
            <h1 className="detail-banner-title">Window Cleaning</h1>
            <p className="detail-banner-subtitle">
              High-rise rope access, water-fed carbon pole systems, and commercial glazing maintenance.
            </p>
          </ScrollReveal>
        </div>
      </header>

      {/* Detailed Overview */}
      <section className="detail-content-section section">
        <div className="container detail-grid">
          <div className="detail-main-text">
            <ScrollReveal>
              <h2 className="detail-section-title">Commercial Window & Glass Panel Cleaning</h2>
              <p>
                Dirty windows reduce natural light and compromise the professional appearance of your premises. Landsdown Cleaning provides comprehensive window cleaning solutions for commercial offices, residential blocks, retail store fronts, and high-rise facades throughout the United Kingdom.
              </p>
              
              <h3 className="detail-sub-title">1. High-Rise Rope Access & Cradles</h3>
              <p>
                For multi-storey commercial towers, our IRATA-certified abseilers utilize secure rope access techniques and building cradles. This allows us to clean high-altitude glazing safely and thoroughly without the need for intrusive scaffolding.
              </p>

              <h3 className="detail-sub-title">2. Water-Fed Carbon Fiber Poles</h3>
              <p>
                We utilize water-fed telescopic pole systems that reach heights of up to 80 feet (approx. 6 storeys) directly from ground level. These poles pump purified de-ionized water to scrub and rinse glass, leaving a streak-free shine whilst keeping technicians safely on the ground.
              </p>

              <h3 className="detail-sub-title">3. Interior Glass & Atrium Maintenance</h3>
              <p>
                We clean interior glass panels, office partitions, mirrors, roof lights, and complex architectural atriums. Our teams utilize lightweight lifting platforms and micro-fiber squeegee kits to clean interior spaces with minimal disruption to your workforce.
              </p>

              <h3 className="detail-sub-title">4. Safety Audits & Compliance</h3>
              <p>
                Window cleaning at height is subject to strict health and safety rules. We draft comprehensive risk assessments, inspect abseiling anchor points, and carry out operations in strict compliance with the Work at Height Regulations 2005.
              </p>
              
              <div className="detail-actions">
                <Link to="/contact" className="btn btn-primary">Schedule Window Wash</Link>
                <Link to="/services/cleaning" className="btn btn-secondary">Back to Cleaning</Link>
              </div>
            </ScrollReveal>
          </div>

          <div className="detail-visual-collage">
            <ScrollReveal delay={200}>
              <h3 className="collage-header-title">Glazing Operations</h3>
              <p className="collage-header-desc">Visual documentation of rope inspections, purified water filtration systems, and streak-free glazes.</p>
              <div className="collage-grid-5">
                {images.map((img, idx) => (
                  <div key={idx} className={`collage-item item-${idx + 1}`}>
                    <DecorativeImage category="cleaning" title={img.title} index={img.index} aspectRatio={idx === 0 ? '16/9' : '1/1'} />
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
