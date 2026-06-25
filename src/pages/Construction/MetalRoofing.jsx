import React from 'react';
import { Link } from 'react-router-dom';
import ScrollReveal from '../../components/ScrollReveal';
import DecorativeImage from '../../components/DecorativeImage';
import './ConstructionPages.css';

export default function MetalRoofing() {
  const images = [
    { title: 'Industrial Standing Seam Roof', index: 36 },
    { title: 'Residential Zinc Cladding', index: 37 },
    { title: 'Roof Insulation System', index: 38 },
    { title: 'Precision Leak Repair Work', index: 39 },
    { title: 'Completed Roofing Project', index: 40 }
  ];

  return (
    <div className="sub-service-detail-page">
      {/* Detail Banner */}
      <header className="detail-banner-section section">
        <div className="container">
          <ScrollReveal>
            <span className="section-tag"><Link to="/services/construction">Construction</Link> // Service Division</span>
            <h1 className="detail-banner-title">Metal Roofing</h1>
            <p className="detail-banner-subtitle">
              Industrial cladding, standing seam installations, leak repairs, and commercial maintenance systems.
            </p>
          </ScrollReveal>
        </div>
      </header>

      {/* Detailed Overview */}
      <section className="detail-content-section section">
        <div className="container detail-grid">
          <div className="detail-main-text">
            <ScrollReveal>
              <h2 className="detail-section-title">Industrial & Residential Metal Roofing Systems</h2>
              <p>
                A metal roof represents a highly durable, energy-efficient, and structurally sound investment. Landsdown Construction supplies premium metal roofing services across the UK, specializing in standing seam steel, copper, zinc cladding, and industrial insulated panels.
              </p>
              
              <h3 className="detail-sub-title">1. Industrial Cladding & Standing Seam Roofing</h3>
              <p>
                We construct standing seam roofing systems for warehouses, retail outlets, and modern residential developments. These systems utilize continuous metal panels locked together with concealed clips, providing a waterproof barrier and clean architectural lines.
              </p>

              <h3 className="detail-sub-title">2. Residential Zinc, Copper & Aluminium Systems</h3>
              <p>
                Metal roofing is increasingly popular in modern architecture due to its longevity and design flexibility. We supply and install custom-fabricated zinc and copper roofs, which develop a natural patina over time, resisting corrosion and requiring near-zero maintenance.
              </p>

              <h3 className="detail-sub-title">3. Scheduled Roof Maintenance & Thermal Upgrades</h3>
              <p>
                To extend the life of your metal roof, we conduct detailed cleaning, check gutter seals, re-torque fasteners, and apply protective coatings. We also install high-performance roof insulation, boosting thermal efficiency and reducing building energy bills.
              </p>

              <h3 className="detail-sub-title">4. Leak Detection & Repairs</h3>
              <p>
                Our repair teams are equipped with thermal imaging cameras to locate water ingress and structural vulnerabilities. We replace damaged panels, reseal joints, repair flashings, and secure panels against high wind loads.
              </p>
              
              <div className="detail-actions">
                <Link to="/contact" className="btn btn-primary">Request Roof Survey</Link>
                <Link to="/services/construction" className="btn btn-secondary">Back to Construction</Link>
              </div>
            </ScrollReveal>
          </div>

          <div className="detail-visual-collage">
            <ScrollReveal delay={200}>
              <h3 className="collage-header-title">Metal Roofing Operations</h3>
              <p className="collage-header-desc">Visual summaries representing sheet profiling, insulation grids, joint sealing, and completed structures.</p>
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
