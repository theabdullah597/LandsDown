import React from 'react';
import { Link } from 'react-router-dom';
import ScrollReveal from '../../components/ScrollReveal';
import DecorativeImage from '../../components/DecorativeImage';
import './ConstructionPages.css';

export default function HouseRenovation() {
  const images = [
    { title: 'Modern Kitchen Renovation', index: 31 },
    { title: 'Luxury Bathroom Fit-Out', index: 32 },
    { title: 'Rear House Extension', index: 33 },
    { title: 'Open-Plan Structural Work', index: 34 },
    { title: 'Property Refurbishment Finish', index: 35 }
  ];

  return (
    <div className="sub-service-detail-page">
      {/* Detail Banner */}
      <header className="detail-banner-section section">
        <div className="container">
          <ScrollReveal>
            <span className="section-tag"><Link to="/services/construction">Construction</Link> // Service Division</span>
            <h1 className="detail-banner-title">House Renovation</h1>
            <p className="detail-banner-subtitle">
              High-end kitchen transformations, bathroom renovations, structural extensions, and property modernizations.
            </p>
          </ScrollReveal>
        </div>
      </header>

      {/* Detailed Overview */}
      <section className="detail-content-section section">
        <div className="container detail-grid">
          <div className="detail-main-text">
            <ScrollReveal>
              <h2 className="detail-section-title">Premium Property Modernization & Renovation</h2>
              <p>
                From historical Victorian restorations to sleek contemporary modernizations, Landsdown Construction delivers premium house renovation services. We partner with interior designers, structural engineers, and skilled artisans to renovate living spaces with architectural precision.
              </p>
              
              <h3 className="detail-sub-title">1. Kitchen & Bathroom Transformations</h3>
              <p>
                We construct bespoke, high-performance kitchens and luxury spa-like bathrooms. Our teams handle all aspects of the fit-out, including gas connections (Safe Register equivalent), electrical works, plumbing, tiling, custom joinery, and premium worktop installations.
              </p>

              <h3 className="detail-sub-title">2. Rear & Side Extensions</h3>
              <p>
                Expand your footprint with single or double-storey house extensions. We manage groundworks, brickwork, insulating building controls, structural steel beam placements, and bi-fold door installations, seamlessly blending the new extension with your home’s existing architecture.
              </p>

              <h3 className="detail-sub-title">3. Interior Upgrades & Structural Alterations</h3>
              <p>
                Transform closed layouts into modern, open-plan spaces. We install load-bearing RSJ steel beams, construct timber partitions, lay acoustic flooring, plaster walls, and update internal lighting, increasing natural light flow and property value.
              </p>

              <h3 className="detail-sub-title">4. Full Property Modernization</h3>
              <p>
                We carry out complete property refurbishments, including full rewiring, heating upgrades, insulating external walls, replacing windows, and high-end painting and decorating, restoring structural integrity to older UK homes.
              </p>
              
              <div className="detail-actions">
                <Link to="/contact" className="btn btn-primary">Plan Your Renovation</Link>
                <Link to="/services/construction" className="btn btn-secondary">Back to Construction</Link>
              </div>
            </ScrollReveal>
          </div>

          <div className="detail-visual-collage">
            <ScrollReveal delay={200}>
              <h3 className="collage-header-title">Renovation Projects</h3>
              <p className="collage-header-desc">Visual showcase representing kitchen fitting, bathroom plumbing, structural steel, and fine finishes.</p>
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
