import React from 'react';
import { Link } from 'react-router-dom';
import ScrollReveal from '../../components/ScrollReveal';
import DecorativeImage from '../../components/DecorativeImage';
import './PayrollHRPages.css';

export default function PayrollEducation() {
  const images = [
    { title: 'School Rota Payroll System', index: 60 },
    { title: 'Teachers Pension Return', index: 61 },
    { title: 'LGPS Employer Pension Ledger', index: 62 },
    { title: 'Local Authority Compliance File', index: 63 },
    { title: 'Education Audit Record', index: 64 }
  ];

  return (
    <div className="sub-service-detail-page">
      {/* Detail Banner */}
      <header className="detail-banner-section section">
        <div className="container">
          <ScrollReveal>
            <span className="section-tag"><Link to="/services/payroll-hr">Payroll & HR</Link> // Service Division</span>
            <h1 className="detail-banner-title">Payroll for Education</h1>
            <p className="detail-banner-subtitle">
              Specialized payroll, Teachers' Pension Scheme (TPS) auditing, and academy trust reporting systems.
            </p>
          </ScrollReveal>
        </div>
      </header>

      {/* Detailed Overview */}
      <section className="detail-content-section section">
        <div className="container detail-grid">
          <div className="detail-main-text">
            <ScrollReveal>
              <h2 className="detail-section-title">School & Teacher Payroll Administration</h2>
              <p>
                The UK education sector faces highly specific payroll requirements. Schools, colleges, and multi-academy trusts (MATs) must manage complex teacher pay scales, term-time-only adjustments, and statutory returns for public sector pension systems. Landsdown offers dedicated educational payroll support, ensuring strict compliance.
              </p>
              
              <h3 className="detail-sub-title">1. Teachers' Pension Scheme (TPS) Support</h3>
              <p>
                We handle the admin for the Teachers' Pension Scheme, compiling monthly data collections (MDC), processing retirement files, and preparing the annual service returns (ASR). Our payroll specialists ensure salary bands and pension thresholds are mapped accurately.
              </p>

              <h3 className="detail-sub-title">2. Local Government Pension Scheme (LGPS)</h3>
              <p>
                For support staff in schools and academies, we manage the Local Government Pension Scheme. We coordinate end-of-year returns, process joiners and leavers, and ensure correct tier rates are applied based on variable earnings.
              </p>

              <h3 className="detail-sub-title">3. Complex Teacher Pay Scales & Rotas</h3>
              <p>
                We calculate pay based on regional scales (Inner London, Outer London, Fringe, Main, and Upper Pay Ranges), Leadership pay scales, and supply teacher rotas. We process allowances such as SEN (Special Educational Needs) and TLR (Teaching and Learning Responsibility) payments.
              </p>

              <h3 className="detail-sub-title">4. Local Authority Reporting & Auditing</h3>
              <p>
                We generate local authority data returns, gender pay gap reports, and School Workforce Census payroll uploads. Our audits ensure academy trust structures are fully aligned with Department for Education (DfE) requirements.
              </p>
              
              <div className="detail-actions">
                <Link to="/contact" className="btn btn-primary">Outsource School Payroll</Link>
                <Link to="/services/payroll-hr" className="btn btn-secondary">Back to Payroll</Link>
              </div>
            </ScrollReveal>
          </div>

          <div className="detail-visual-collage">
            <ScrollReveal delay={200}>
              <h3 className="collage-header-title">Education Records</h3>
              <p className="collage-header-desc">Visual documentation of MDC returns, pension logs, academy spreadsheets, and local authority census records.</p>
              <div className="collage-grid-5">
                {images.map((img, idx) => (
                  <div key={idx} className={`collage-item item-${idx + 1}`}>
                    <DecorativeImage category="hr" title={img.title} index={img.index} aspectRatio={idx === 0 ? '16/9' : '1/1'} />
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
