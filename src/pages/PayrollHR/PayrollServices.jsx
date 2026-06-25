import React from 'react';
import { Link } from 'react-router-dom';
import ScrollReveal from '../../components/ScrollReveal';
import DecorativeImage from '../../components/DecorativeImage';
import './PayrollHRPages.css';

export default function PayrollServices() {
  const images = [
    { title: 'HMRC RTI Filing Log', index: 50 },
    { title: 'Tax Code Update Check', index: 51 },
    { title: 'Digital Payslip Portal', index: 52 },
    { title: 'National Insurance Audits', index: 53 },
    { title: 'Client Reporting Dashboard', index: 54 }
  ];

  return (
    <div className="sub-service-detail-page">
      {/* Detail Banner */}
      <header className="detail-banner-section section">
        <div className="container">
          <ScrollReveal>
            <span className="section-tag"><Link to="/services/payroll-hr">Payroll & HR</Link> // Service Division</span>
            <h1 className="detail-banner-title">Payroll Services</h1>
            <p className="detail-banner-subtitle">
              Secure, timely, and fully compliant payroll administration for UK businesses.
            </p>
          </ScrollReveal>
        </div>
      </header>

      {/* Detailed Overview */}
      <section className="detail-content-section section">
        <div className="container detail-grid">
          <div className="detail-main-text">
            <ScrollReveal>
              <h2 className="detail-section-title">HMRC-Compliant Payroll Bureau Services</h2>
              <p>
                Processing payroll internally can be complex and time-consuming. Landsdown provides a fully managed payroll service that guarantees your employees are paid accurately and on time, whilst ensuring your business remains compliant with the latest HMRC tax laws and statutory rules.
              </p>
              
              <h3 className="detail-sub-title">1. End-to-End Payroll Administration</h3>
              <p>
                We handle the complete cycle of payroll processing, including calculations of hourly wages, salaries, overtime, bonuses, commission, and sick pay (SSP), maternity pay (SMP), and paternity pay (SPP). We manage joiners and leavers, compiling P45s and P60s.
              </p>

              <h3 className="detail-sub-title">2. Tax Deductions & HMRC Submissions</h3>
              <p>
                Our team calculates Pay As You Earn (PAYE) income tax deductions, National Insurance contributions (NICs), student loan repayments, and other statutory attachments. We submit Real-Time Information (RTI) files to HMRC at every pay run.
              </p>

              <h3 className="detail-sub-title">3. Secure Digital Payslips & Portals</h3>
              <p>
                We provide employee self-service portals, allowing your staff to securely view and download their digital payslips, P60 summaries, and historic tax documents. This reduces administrative inquiries and ensures complete data security.
              </p>

              <h3 className="detail-sub-title">4. Auto-Enrolment Pension Management</h3>
              <p>
                We calculate employee and employer pension contributions, upload files directly to your pension provider (Nest, People\'s Pension, etc.), and handle opt-ins and opt-outs, keeping your pension scheme compliant.
              </p>
              
              <div className="detail-actions">
                <Link to="/contact" className="btn btn-primary">Outsource Your Payroll</Link>
                <Link to="/services/payroll-hr" className="btn btn-secondary">Back to Payroll</Link>
              </div>
            </ScrollReveal>
          </div>

          <div className="detail-visual-collage">
            <ScrollReveal delay={200}>
              <h3 className="collage-header-title">Bureau Records</h3>
              <p className="collage-header-desc">Visual documentation of tax logs, HMRC interfaces, and secure employee database operations.</p>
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
