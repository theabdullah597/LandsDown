import React from 'react';
import { Link } from 'react-router-dom';
import ScrollReveal from '../../components/ScrollReveal';
import DecorativeImage from '../../components/DecorativeImage';
import './ConstructionPages.css';

export default function ConstructionConsultant() {
  const images = [
    { title: 'Feasibility Site Survey', index: 26 },
    { title: 'Quantity Cost Estimation', index: 27 },
    { title: 'Planning Layout Draft', index: 28 },
    { title: 'Risk Assessment Matrix', index: 29 },
    { title: 'Compliance Regulatory Audit', index: 30 }
  ];

  return (
    <div className="sub-service-detail-page">
      {/* Detail Banner */}
      <header className="detail-banner-section section">
        <div className="container">
          <ScrollReveal>
            <span className="section-tag"><Link to="/services/construction">Construction</Link> // Service Division</span>
            <h1 className="detail-banner-title">Construction Consultant</h1>
            <p className="detail-banner-subtitle">
              Strategic planning, quantity surveying, cost estimation, and planning compliance solutions.
            </p>
          </ScrollReveal>
        </div>
      </header>

      {/* Detailed Overview */}
      <section className="detail-content-section section">
        <div className="container detail-grid">
          <div className="detail-main-text">
            <ScrollReveal>
              <h2 className="detail-section-title">Construction Consultancy & Project Planning</h2>
              <p>
                Navigating a construction project in the United Kingdom requires technical foresight, regulatory compliance, and rigid financial tracking. Landsdown Construction provides expert consultancy and surveying support to developers, businesses, and private clients, mitigating risks before a single shovel touches the ground.
              </p>
              
              <h3 className="detail-sub-title">1. Feasibility Studies & Site Surveys</h3>
              <p>
                Our consultants conduct comprehensive site feasibility studies, evaluating land boundaries, structural constraints, accessibility, and utility services. We identify structural roadblocks early, helping you make informed investment decisions.
              </p>

              <h3 className="detail-sub-title">2. Quantity Surveying & Cost Estimation</h3>
              <p>
                We provide highly detailed cost estimations, material take-offs, and quantity surveys. By drafting accurate Bill of Quantities (BoQ) and cost projections, we prevent budget overruns, analyze construction quotes, and secure commercial pricing transparency.
              </p>

              <h3 className="detail-sub-title">3. Planning Permission & Compliance Support</h3>
              <p>
                Securing Local Authority planning permission and building control sign-offs is critical. Our team handles the preparation of architectural drawings, environmental impact assessments, structural calculations, and building regulations submissions, ensuring a smooth path to approval.
              </p>

              <h3 className="detail-sub-title">4. Risk Management & Contract Administration</h3>
              <p>
                We assess site safety hazards, contract liabilities, supply chain disruptions, and health regulations. Our consultants draft comprehensive risk management matrices and administer contracts, protecting your investments and timeline integrity.
              </p>
              
              <div className="detail-actions">
                <Link to="/contact" className="btn btn-primary">Book Consultation</Link>
                <Link to="/services/construction" className="btn btn-secondary">Back to Construction</Link>
              </div>
            </ScrollReveal>
          </div>

          <div className="detail-visual-collage">
            <ScrollReveal delay={200}>
              <h3 className="collage-header-title">Consultancy Case Files</h3>
              <p className="collage-header-desc">Visual documentation of quantity surveys, planning drafts, and building inspector checks.</p>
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
