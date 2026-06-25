import React from 'react';
import { Link } from 'react-router-dom';
import ScrollReveal from '../components/ScrollReveal';
import DecorativeImage from '../components/DecorativeImage';
import './About.css';

export default function About() {
  const stats = [
    { value: '10+', label: 'Years Experience' },
    { value: '500+', label: 'Clients Served' },
    { value: '4,500+', label: 'Staff Placed' },
    { value: '24/7', label: 'Availability' }
  ];

  const values = [
    {
      title: 'Integrity',
      desc: 'We conduct our business with honest practices, transparent compliance, and clear contracts. Trust is our foundation.'
    },
    {
      title: 'Quality',
      desc: 'We ensure all candidates go through rigorous vetting, background screening, and qualification audits.'
    },
    {
      title: 'Reliability',
      desc: 'When you need temporary cover or immediate contractor support, we deliver certified staff on time.'
    },
    {
      title: 'Excellence',
      desc: 'We strive to provide top executive search capabilities and tailored workspace solutions that exceed expectations.'
    }
  ];

  const team = [
    { name: 'Sarah Sterling', role: 'Managing Director', index: 1 },
    { name: 'James Henderson', role: 'Head of Construction Placements', index: 2 },
    { name: 'Elena Rostova', role: 'Client Relations & Compliance Manager', index: 3 },
    { name: 'Marcus Sterling', role: 'Finance & Payroll Director', index: 4 }
  ];

  const trustReasons = [
    {
      title: 'Sector Expertise',
      desc: 'Our recruiters have direct industry experience in Construction, Healthcare, Facilities, and Corporate HR, ensuring they understand the practical demands of your roles.'
    },
    {
      title: 'Tailored Service Agreements',
      desc: 'We avoid one-size-fits-all contracts. We design custom service solutions that match your operational budgets and staffing schedules.'
    },
    {
      title: 'UK Compliance Adherence',
      desc: 'We rigorously audit qualifications, health records, background screenings, and right-to-work documentation so your business remains fully compliant.'
    }
  ];

  return (
    <div className="about-page">
      {/* About Banner */}
      <header className="about-banner-section section">
        <div className="container text-center">
          <ScrollReveal>
            <span className="section-tag">Empowering Organizations</span>
            <h1 className="about-banner-title">Our Story & Expertise</h1>
            <p className="about-banner-subtitle">
              A UK-wide recruitment partner dedicated to connecting industry leaders with top-tier executive talent.
            </p>
          </ScrollReveal>
        </div>
      </header>

      {/* Story & Vision Section */}
      <section className="story-section section">
        <div className="container story-grid">
          <div className="story-content">
            <ScrollReveal>
              <h2 className="section-title">Company Story</h2>
              <div className="story-text">
                <p>
                  Landsdown Recruitment was founded in the United Kingdom with a clear objective: to bridge the gap between businesses in need of specialized talent and highly skilled professionals seeking meaningful placements. Over the years, we have grown into one of the UK’s most reliable partners for professional staffing, executive search, and end-to-end workforce support.
                </p>
                <p>
                  We recognize that recruitment is not simply about filling roles; it is about building the foundation of a business. By combining localized market expertise with deep industry knowledge, we ensure our clients receive dependable staffing solutions that align with their corporate culture and operational goals.
                </p>
              </div>
            </ScrollReveal>

            {/* Mission & Vision Cards */}
            <div className="mission-vision-grid">
              <ScrollReveal delay={100}>
                <div className="card mv-card">
                  <h3 className="mv-title">Our Mission</h3>
                  <p className="mv-desc">
                    To connect businesses with skilled professionals through reliable, vetted recruitment and workforce solutions that drive growth and compliance.
                  </p>
                </div>
              </ScrollReveal>
              
              <ScrollReveal delay={200}>
                <div className="card mv-card">
                  <h3 className="mv-title">Our Vision</h3>
                  <p className="mv-desc">
                    To become the UK's most trusted workforce partner, renowned for structural integrity, customer satisfaction, and placing high-end executive talent.
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </div>

          <div className="story-visuals">
            <ScrollReveal delay={200}>
              <div className="about-collage">
                <div className="collage-main">
                  <DecorativeImage category="team" title="Landsdown Corporate HQ" index={5} aspectRatio="4/3" />
                </div>
                <div className="collage-secondary">
                  <DecorativeImage category="hr" title="Vetting & Onboarding" index={6} aspectRatio="16/9" />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, idx) => (
              <ScrollReveal key={idx} delay={idx * 100}>
                <div className="stat-card">
                  <span className="stat-value">{stat.value}</span>
                  <span className="stat-label">{stat.label}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="values-section section">
        <div className="container">
          <div className="section-header text-center">
            <ScrollReveal>
              <span className="section-tag">Our Foundations</span>
              <h2 className="section-title">Core Values</h2>
            </ScrollReveal>
          </div>
          <div className="values-grid">
            {values.map((val, idx) => (
              <ScrollReveal key={idx} delay={idx * 100}>
                <div className="card value-card">
                  <div className="value-header">
                    <span className="value-num">/0{idx + 1}</span>
                    <h3 className="value-title">{val.title}</h3>
                  </div>
                  <p className="value-desc">{val.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Recruitment Expertise Section */}
      <section className="expertise-section section">
        <div className="container expertise-grid">
          <div className="expertise-visuals">
            <ScrollReveal>
              <div className="expertise-images-wrapper">
                <div className="exp-img-col">
                  <DecorativeImage category="construction" title="Construction Vetting" index={7} aspectRatio="1/1" />
                  <DecorativeImage category="cleaning" title="Hygiene Standards" index={8} aspectRatio="1/1" />
                </div>
                <div className="exp-img-col gap-offset">
                  <DecorativeImage category="facilities" title="FM Site Operations" index={9} aspectRatio="1/1" />
                  <DecorativeImage category="payroll" title="HR Administrative Audits" index={10} aspectRatio="1/1" />
                </div>
              </div>
            </ScrollReveal>
          </div>
          
          <div className="expertise-content">
            <ScrollReveal delay={200}>
              <span className="section-tag">Direct Industry Vetting</span>
              <h2 className="section-title">Recruitment Expertise</h2>
              <div className="expertise-paragraphs">
                <p>
                  At Landsdown Recruitment, we don’t just match resumes to keywords. We employ strict industry-specific vetting parameters led by dedicated compliance managers who understand sector regulations inside out.
                </p>
                <p>
                  For Construction, we verify CSCS cards, trade qualifications, and site management safety compliance records. For Facilities Management, we verify security clearances and facility engineering certifications. In Cleaning Services, we ensure staff are trained in modern health, safety, and sanitization practices.
                </p>
                <p>
                  This rigid onboarding protocol ensures that every contractor, manager, and administrative professional we place is fully qualified, legally cleared, and ready to contribute to your operations from day one.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Why Businesses Trust Us */}
      <section className="trust-section section">
        <div className="container">
          <div className="section-header">
            <ScrollReveal>
              <span className="section-tag">Strategic Value</span>
              <h2 className="section-title">Why Businesses Trust Us</h2>
            </ScrollReveal>
          </div>
          <div className="trust-grid">
            {trustReasons.map((reason, idx) => (
              <ScrollReveal key={idx} delay={idx * 120}>
                <div className="trust-card">
                  <div className="trust-marker"></div>
                  <div className="trust-card-content">
                    <h3 className="trust-card-title">{reason.title}</h3>
                    <p className="trust-card-desc">{reason.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section section">
        <div className="container">
          <div className="section-header text-center">
            <ScrollReveal>
              <span className="section-tag">The Specialists</span>
              <h2 className="section-title">Our Leadership Team</h2>
            </ScrollReveal>
          </div>
          <div className="team-grid">
            {team.map((member, idx) => (
              <ScrollReveal key={idx} delay={idx * 100}>
                <div className="card team-card">
                  <div className="team-image-placeholder">
                    <DecorativeImage category="team" title={member.name} index={member.index + 10} aspectRatio="1/1" />
                  </div>
                  <div className="team-info">
                    <h3 className="team-member-name">{member.name}</h3>
                    <span className="team-member-role">{member.role}</span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-banner-section section">
        <div className="container">
          <ScrollReveal className="cta-wrapper card">
            <div className="cta-overlay-pattern"></div>
            <div className="cta-content">
              <span className="section-tag">Workforce Solutions</span>
              <h2 className="cta-heading">Partner with Landsdown Today</h2>
              <p className="cta-paragraph">
                Let us assist you in securing top executive search talent or building a flexible, fully compliant contracting team.
              </p>
              <div className="cta-actions">
                <Link to="/contact" className="btn btn-primary">Contact Us</Link>
                <Link to="/contact?book=true" className="btn btn-secondary">Book a Call</Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
