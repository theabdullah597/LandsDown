import React from 'react';
import ScrollReveal from '../components/ScrollReveal';

export default function PrivacyPolicy() {
  return (
    <div className="policy-page section" style={{ paddingTop: '160px', minHeight: '80vh' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        <ScrollReveal>
          <span className="section-tag">Legal & Compliance</span>
          <h1 style={{ fontSize: '38px', marginBottom: '20px', fontFamily: 'var(--font-display)', color: 'var(--text-main)' }}>Privacy Policy</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '30px', fontFamily: 'var(--font-mono)' }}>Last Updated: June 25, 2026</p>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', lineHeight: '1.7', fontSize: '15px' }}>
            <p>
              At Landsdown Recruitment, we take your privacy and personal data protection seriously. This Privacy Policy details how we collect, process, and protect your information in accordance with the UK General Data Protection Regulation (UK GDPR) and the Data Protection Act 2018.
            </p>

            <h3 style={{ fontFamily: 'var(--font-display)', color: 'var(--primary-color)', fontSize: '18px', marginTop: '10px' }}>1. Information We Collect</h3>
            <p>
              When you submit an inquiry through our contact form, apply for work, or coordinate placement services, we may collect:
            </p>
            <ul style={{ paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <li>Contact details (Full Name, Email Address, Phone Number, Company Name)</li>
              <li>Right-to-work documents, trade accreditations (CSCS cards, certifications), and work histories for candidate applications</li>
              <li>Company invoicing and financial details for client payroll services</li>
            </ul>

            <h3 style={{ fontFamily: 'var(--font-display)', color: 'var(--primary-color)', fontSize: '18px', marginTop: '10px' }}>2. How We Use Your Data</h3>
            <p>
              We process personal and client data strictly for the following purposes:
            </p>
            <ul style={{ paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <li>Providing specialist staffing recruitment and contractor placements</li>
              <li>Processing payroll, tax deductions, and pension contributions for client workforces</li>
              <li>Responding to business inquiries and consultation bookings</li>
              <li>Ensuring health and safety compliance across construction and facilities sites</li>
            </ul>

            <h3 style={{ fontFamily: 'var(--font-display)', color: 'var(--primary-color)', fontSize: '18px', marginTop: '10px' }}>3. Data Storage & Security</h3>
            <p>
              All personal data is stored securely in encrypted cloud environments with restricted staff access. We retain candidate documents only as long as necessary to coordinate placement options, or as required by HMRC and UK employment laws.
            </p>

            <h3 style={{ fontFamily: 'var(--font-display)', color: 'var(--primary-color)', fontSize: '18px', marginTop: '10px' }}>4. Your Rights</h3>
            <p>
              Under UK GDPR, you have the right to request access to your personal data, request corrections, object to processing, or request erasure. Contact our compliance department at <a href="mailto:info@landsdownrecruitment.com" style={{ color: 'var(--primary-color)' }}>info@landsdownrecruitment.com</a> to exercise these rights.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
