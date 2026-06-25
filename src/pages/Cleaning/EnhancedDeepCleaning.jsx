import React from 'react';
import { Link } from 'react-router-dom';
import ScrollReveal from '../../components/ScrollReveal';
import DecorativeImage from '../../components/DecorativeImage';
import './CleaningPages.css';

export default function EnhancedDeepCleaning() {
  const images = [
    { title: 'Electrostatic Disinfection Fog', index: 80 },
    { title: 'Post Construction Debris Cleans', index: 81 },
    { title: 'Commercial Kitchen Deep Cleans', index: 82 },
    { title: 'HVAC Air Duct Sanitization', index: 83 },
    { title: 'Infection Control Swab Test', index: 84 }
  ];

  return (
    <div className="sub-service-detail-page">
      {/* Detail Banner */}
      <header className="detail-banner-section section">
        <div className="container">
          <ScrollReveal>
            <span className="section-tag"><Link to="/services/cleaning">Cleaning Services</Link> // Service Division</span>
            <h1 className="detail-banner-title">Enhanced Deep Cleaning</h1>
            <p className="detail-banner-subtitle">
              Sanitization, biological infection control, and post-construction cleaning.
            </p>
          </ScrollReveal>
        </div>
      </header>

      {/* Detailed Overview */}
      <section className="detail-content-section section">
        <div className="container detail-grid">
          <div className="detail-main-text">
            <ScrollReveal>
              <h2 className="detail-section-title">Deep Cleaning & Biological Sanitization</h2>
              <p>
                Standard daily cleaning is often not enough to eradicate deep-seated grime, allergens, and harmful pathogens. Landsdown provides enhanced deep cleaning services that combine high-performance chemicals, specialized equipment, and certified hygiene specialists to disinfect environments.
              </p>
              
              <h3 className="detail-sub-title">1. Infection Control & Electrostatic Fogging</h3>
              <p>
                We protect spaces against viral outbreaks. Utilizing electrostatic fogging machines, we disperse a fine mist of hospital-grade, non-toxic disinfectant that wraps around all surfaces, killing 99.99% of bacteria and viruses within minutes.
              </p>

              <h3 className="detail-sub-title">2. Post-Construction Deep Cleans</h3>
              <p>
                Building works leave a heavy layer of brick dust, plaster residues, paint splatters, and adhesive coatings. Our post-construction teams carry out rough, fine, and sparkle cleans, transforming chaotic building sites into immaculate, ready-to-occupy spaces.
              </p>

              <h3 className="detail-sub-title">3. Commercial Kitchen Deep Cleans</h3>
              <p>
                We clean commercial kitchen systems to comply with the Food Safety Act 1990. Our teams degrease extraction hoods, scrub cooking ranges, steam-clean tiles, and disinfect prep counters, preventing food-borne pathogens and fire hazards.
              </p>

              <h3 className="detail-sub-title">4. Ventilation & Duct Cleaning</h3>
              <p>
                Dust, mould, and grease build up in HVAC duct systems, compromising indoor air quality and creating fire risks. We vacuum, sanitize, and seal duct networks, restoring air hygiene and thermal system efficiency.
              </p>
              
              <div className="detail-actions">
                <Link to="/contact" className="btn btn-primary">Book Deep Clean</Link>
                <Link to="/services/cleaning" className="btn btn-secondary">Back to Cleaning</Link>
              </div>
            </ScrollReveal>
          </div>

          <div className="detail-visual-collage">
            <ScrollReveal delay={200}>
              <h3 className="collage-header-title">Deep Cleaning Logs</h3>
              <p className="collage-header-desc">Visual documentation of fogging coverage, dust removal filters, degreased vents, and ATP swab test reports.</p>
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
