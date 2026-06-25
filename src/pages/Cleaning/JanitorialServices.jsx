import React from 'react';
import { Link } from 'react-router-dom';
import ScrollReveal from '../../components/ScrollReveal';
import DecorativeImage from '../../components/DecorativeImage';
import './CleaningPages.css';

export default function JanitorialServices() {
  const images = [
    { title: 'Daily Office Desk Clean', index: 85 },
    { title: 'Waste Segregation Station', index: 86 },
    { title: 'Washroom Dispenser Install', index: 87 },
    { title: 'Daytime Porter Assistance', index: 88 },
    { title: 'Eco Cleaning Chemical Stock', index: 89 }
  ];

  return (
    <div className="sub-service-detail-page">
      {/* Detail Banner */}
      <header className="detail-banner-section section">
        <div className="container">
          <ScrollReveal>
            <span className="section-tag"><Link to="/services/cleaning">Cleaning Services</Link> // Service Division</span>
            <h1 className="detail-banner-title">Janitorial Services</h1>
            <p className="detail-banner-subtitle">
              Daily office cleaning, waste management, washroom hygiene contracts, and daytime porter services.
            </p>
          </ScrollReveal>
        </div>
      </header>

      {/* Detailed Overview */}
      <section className="detail-content-section section">
        <div className="container detail-grid">
          <div className="detail-main-text">
            <ScrollReveal>
              <h2 className="detail-section-title">Professional Janitorial & Porter Services</h2>
              <p>
                A clean workspace supports worker well-being and productivity. Landsdown Cleaning provides professional, reliable daily janitorial services and daytime porters who maintain your premises in pristine condition throughout the working day.
              </p>
              
              <h3 className="detail-sub-title">1. Daily Office & Desk Cleaning</h3>
              <p>
                Our contract cleaners perform structured cleaning routines, including dust removal, sanitizing high-touch points, vacuuming carpets, mopping hard floors, and wiping down desk spaces. We operate outside of business hours to ensure a pristine office every morning.
              </p>

              <h3 className="detail-sub-title">2. Washroom Hygiene & Dispenser Services</h3>
              <p>
                Washroom standards represent a direct reflection of your business. We provide daily cleaning, sanitize toilet systems, empty sanitary bins, and restock soap, paper towels, and toilet rolls, ensuring complete washroom hygiene.
              </p>

              <h3 className="detail-sub-title">3. Waste Management & Recycling Logs</h3>
              <p>
                We handle office waste collection, segregating recyclable paper, plastics, and glass from general waste. We transport waste to central collection points in accordance with UK environmental policies.
              </p>

              <h3 className="detail-sub-title">4. Daytime Porter & Maintenance Support</h3>
              <p>
                For high-traffic environments, our daytime porters maintain common areas, clean spillages immediately, restock kitchen spaces, clean conference rooms between meetings, and support general facility management.
              </p>
              
              <div className="detail-actions">
                <Link to="/contact" className="btn btn-primary">Hire Janitorial Staff</Link>
                <Link to="/services/cleaning" className="btn btn-secondary">Back to Cleaning</Link>
              </div>
            </ScrollReveal>
          </div>

          <div className="detail-visual-collage">
            <ScrollReveal delay={200}>
              <h3 className="collage-header-title">Janitorial Logistics</h3>
              <p className="collage-header-desc">Visual documentation of desk checklists, waste bins, washroom logs, and chemical storage safety charts.</p>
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
