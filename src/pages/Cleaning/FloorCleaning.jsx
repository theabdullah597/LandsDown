import React from 'react';
import { Link } from 'react-router-dom';
import ScrollReveal from '../../components/ScrollReveal';
import DecorativeImage from '../../components/DecorativeImage';
import './CleaningPages.css';

export default function FloorCleaning() {
  const images = [
    { title: 'Carpet Hot Water Extraction', index: 90 },
    { title: 'Hard Floor Buffing Machine', index: 91 },
    { title: 'Tile & Grout Pressure Scrub', index: 92 },
    { title: 'Stone Floor Sealant Layer', index: 93 },
    { title: 'Vinyl Strip and Polish Done', index: 94 }
  ];

  return (
    <div className="sub-service-detail-page">
      {/* Detail Banner */}
      <header className="detail-banner-section section">
        <div className="container">
          <ScrollReveal>
            <span className="section-tag"><Link to="/services/cleaning">Cleaning Services</Link> // Service Division</span>
            <h1 className="detail-banner-title">Floor Cleaning</h1>
            <p className="detail-banner-subtitle">
              Professional carpet steam cleaning, tile scrubbing, vinyl stripping, and hard floor polishing.
            </p>
          </ScrollReveal>
        </div>
      </header>

      {/* Detailed Overview */}
      <section className="detail-content-section section">
        <div className="container detail-grid">
          <div className="detail-main-text">
            <ScrollReveal>
              <h2 className="detail-section-title">Hard & Soft Floor Restorations</h2>
              <p>
                Flooring represents a substantial capital investment in any commercial facility. Landsdown Cleaning provides specialized floor cleaning and maintenance services that restore the original appearance of your floors, extend their lifespan, and ensure safety.
              </p>
              
              <h3 className="detail-sub-title">1. Carpet Hot-Water Extraction</h3>
              <p>
                Commercial carpets trap deep dirt, allergens, and bacteria. We utilize high-pressure hot water extraction machines (steam cleaning) combined with eco-friendly sanitizing solutions to wash out deep soil and lift stains, restoring carpet pile.
              </p>

              <h3 className="detail-sub-title">2. Hard Floor Buffing & Polishing</h3>
              <p>
                We clean and polish marble, granite, terrazzo, and luxury vinyl tiles (LVT). Utilizing high-speed rotary buffers and diamond-impregnated polishing pads, we remove surface scratches and restore a high-gloss, slip-resistant finish.
              </p>

              <h3 className="detail-sub-title">3. Tile & Grout Scrubbing</h3>
              <p>
                Dirt accumulates in porous tile grout, creating dark grout lines and bacterial growth. We apply specialized alkaline cleaning solutions and scrub with cylindrical brush machines, washing grout lines back to original colours.
              </p>

              <h3 className="detail-sub-title">4. Vinyl Strip & Seal Maintenance</h3>
              <p>
                Vinyl and linoleum floors require periodic protection. We apply chemical strippers to remove old, discoloured wax sealants, thoroughly wash the bare floor, and apply multiple coats of high-durability polymer polish, creating a glossy defensive shell.
              </p>
              
              <div className="detail-actions">
                <Link to="/contact" className="btn btn-primary">Book Floor Survey</Link>
                <Link to="/services/cleaning" className="btn btn-secondary">Back to Cleaning</Link>
              </div>
            </ScrollReveal>
          </div>

          <div className="detail-visual-collage">
            <ScrollReveal delay={200}>
              <h3 className="collage-header-title">Floor Projects</h3>
              <p className="collage-header-desc">Visual documentation of rotary buffing operations, steam pressure gauges, strip chemicals, and glossy polymers.</p>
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
