import React from 'react';
import ScrollReveal from '../components/ScrollReveal';

export default function TermsConditions() {
  return (
    <div className="policy-page section" style={{ paddingTop: '160px', minHeight: '80vh' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        <ScrollReveal>
          <span className="section-tag">Legal & Compliance</span>
          <h1 style={{ fontSize: '38px', marginBottom: '20px', fontFamily: 'var(--font-display)', color: 'var(--text-main)' }}>Terms & Conditions</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '30px', fontFamily: 'var(--font-mono)' }}>Last Updated: June 25, 2026</p>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', lineHeight: '1.7', fontSize: '15px' }}>
            <p>
              Welcome to the Landsdown Recruitment website. By accessing or using our recruitment portal, booking consultation calls, or engaging our contractor services, you agree to comply with and be bound by the following Terms & Conditions.
            </p>

            <h3 style={{ fontFamily: 'var(--font-display)', color: 'var(--primary-color)', fontSize: '18px', marginTop: '10px' }}>1. Provision of Services</h3>
            <p>
              Landsdown Recruitment provides workforce placement and payroll bureau administration across Construction, Healthcare, Cleaning, and Facilities Management sectors in the United Kingdom. All placement agreements, temp contractor hires, and payroll SLA agreements are subject to separate formal signed commercial contracts.
            </p>

            <h3 style={{ fontFamily: 'var(--font-display)', color: 'var(--primary-color)', fontSize: '18px', marginTop: '10px' }}>2. Candidate Applications & Accreditation</h3>
            <p>
              Candidates applying for vacancies through Landsdown agree to provide accurate, honest documents, work references, and trade cards (e.g. CSCS, gas safety licenses, nursing registration). Providing false or misleading information will result in immediate removal from active registers.
            </p>

            <h3 style={{ fontFamily: 'var(--font-display)', color: 'var(--primary-color)', fontSize: '18px', marginTop: '10px' }}>3. Website Usage Liabilities</h3>
            <p>
              While we make every effort to ensure the accuracy of content, sector details, and compliance guides on this website, they are provided for general informational purposes only. Landsdown is not liable for errors, omissions, or project disruptions resulting from reliance on the website content.
            </p>

            <h3 style={{ fontFamily: 'var(--font-display)', color: 'var(--primary-color)', fontSize: '18px', marginTop: '10px' }}>4. Governing Law</h3>
            <p>
              These Terms & Conditions are governed by and construed in accordance with the laws of England and Wales. Any disputes arising out of the use of this website shall be subject to the exclusive jurisdiction of the courts of England and Wales.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
