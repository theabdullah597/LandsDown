import React from 'react';
import { Link } from 'react-router-dom';
import ScrollReveal from '../../components/ScrollReveal';
import DecorativeImage from '../../components/DecorativeImage';
import './PayrollHRPages.css';

export default function PayrollAccountants() {
  const images = [
    { title: 'General Ledger Integration', index: 55 },
    { title: 'Year-End Audit Ledger', index: 56 },
    { title: 'Financial Report Summary', index: 57 },
    { title: 'Corporate Tax Planning File', index: 58 },
    { title: 'Accountant Compliance Audit', index: 59 }
  ];

  return (
    <div className="sub-service-detail-page">
      {/* Detail Banner */}
      <header className="detail-banner-section section">
        <div className="container">
          <ScrollReveal>
            <span className="section-tag"><Link to="/services/payroll-hr">Payroll & HR</Link> // Service Division</span>
            <h1 className="detail-banner-title">Payroll & Accountants</h1>
            <p className="detail-banner-subtitle">
              Financial reporting, double-entry accounting integration, and dedicated payroll audit compliance.
            </p>
          </ScrollReveal>
        </div>
      </header>

      {/* Detailed Overview */}
      <section className="detail-content-section section">
        <div className="container detail-grid">
          <div className="detail-main-text">
            <ScrollReveal>
              <h2 className="detail-section-title">Accounting & Audit Integration Services</h2>
              <p>
                At Landsdown, we bridge the gap between payroll calculations and corporate accounting. We work directly with your internal finance directors, controllers, and external auditors to ensure payroll costs map perfectly to your general ledger, preserving data integrity and simplifying year-end tax returns.
              </p>
              
              <h3 className="detail-sub-title">1. General Ledger & Software Integration</h3>
              <p>
                We generate customized journal entries and CSV imports for leading accounting platforms (Sage, Xero, QuickBooks, SAP). This automates the mapping of gross pay, employer NICs, student loans, and pension liabilities directly to corresponding ledger accounts, eliminating manual errors.
              </p>

              <h3 className="detail-sub-title">2. In-Depth Financial & Cost-Center Reporting</h3>
              <p>
                We compile detailed cost-center reports, allowing your finance team to track labour costs by department, branch, contract, or project code. This micro-level data is essential for assessing business profitability and planning future recruitment.
              </p>

              <h3 className="detail-sub-title">3. Comprehensive Payroll Audits</h3>
              <p>
                We conduct periodic internal audits to ensure tax calculations and employee codes are aligned. We review pension contributions, HMRC payments, statutory sick pay disbursements, and contractor IR35 logs, preparing clean records for external audit reviews.
              </p>

              <h3 className="detail-sub-title">4. Corporate Tax Planning</h3>
              <p>
                We assist in calculating payroll-related tax reliefs, apprenticeship levy allocations, and director salary optimization models. By structuring benefits and director drawings efficiently, we help optimize your corporation tax position.
              </p>
              
              <div className="detail-actions">
                <Link to="/contact" className="btn btn-primary">Speak to an Accountant</Link>
                <Link to="/services/payroll-hr" className="btn btn-secondary">Back to Payroll</Link>
              </div>
            </ScrollReveal>
          </div>

          <div className="detail-visual-collage">
            <ScrollReveal delay={200}>
              <h3 className="collage-header-title">Accounting Documentation</h3>
              <p className="collage-header-desc">Visual summaries representing ledger balances, journal entry mappings, audit logs, and cost center dashboards.</p>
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
