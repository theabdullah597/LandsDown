import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import ScrollReveal from '../components/ScrollReveal';
import DecorativeImage from '../components/DecorativeImage';
import './Home.css';

export default function Home() {
  const [activeFaq, setActiveFaq] = useState(null);

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const featureCards = [
    {
      title: 'Selection Process',
      desc: 'Simple and efficient hiring.',
      tag: 'PROCESS'
    },
    {
      title: 'Document Sorting',
      desc: 'Organised and accurate paperwork.',
      tag: 'COMPLIANCE'
    },
    {
      title: 'Negotiable Salary',
      desc: 'Flexible pay options.',
      tag: 'FLEXIBILITY'
    }
  ];

  const serviceCards = [
    {
      title: 'Construction',
      desc: 'As a trusted main contractor, we focus on quality, transparency, and reliable delivery. Our team works closely with clients to ensure every project is completed safely and on time.',
      link: '/services/construction',
      category: 'construction',
      index: 105
    },
    {
      title: 'Payroll and HR Solutions',
      desc: 'Handle payroll and HR administration so you can focus on running your business. From accurate payroll processing and compliance to contracts and ongoing support.',
      link: '/services/payroll-hr',
      category: 'payroll',
      index: 107
    },
    {
      title: 'Cleaning Services',
      desc: 'We recognise that effective cleaning management plays a critical role in upholding quality standards, supporting day-to-day operations, and ensuring a safe environment.',
      link: '/services/cleaning',
      category: 'cleaning',
      index: 109
    },
    {
      title: 'Facilities Management',
      desc: 'We provide dependable, cost-efficient facilities management services that support seamless operations, ensure compliance, and maintain safe, well-presented spaces.',
      link: '/services/facilities-management',
      category: 'facilities',
      index: 111
    }
  ];

  const whyChooseUs = [
    {
      title: 'Qualified & Trusted Professionals',
      desc: 'Our team is fully trained, experienced, and certified to deliver consistent, high-quality service you can rely on.'
    },
    {
      title: 'Bespoke Service Solutions',
      desc: 'We tailor our services to match your operational needs, ensuring practical solutions that fit your business.'
    },
    {
      title: 'Round-the-Clock Support',
      desc: 'Our services are available 24/7 to provide reliable support whenever you need it.'
    },
    {
      title: 'Modern Tools & Systems',
      desc: 'We use up-to-date technology and efficient systems to improve performance, reporting, and service delivery.'
    }
  ];

  const faqs = [
    {
      q: 'What types of positions do you recruit for?',
      a: 'We specialize in connecting businesses with talent across a wide range of industries and roles, from entry-level positions to executive searches, covering Construction, Cleaning, Facilities, and HR/Payroll administration.'
    },
    {
      q: 'How does your recruitment process work?',
      a: 'We identify requirements, source candidates, conduct thorough screenings, verify credentials and background checks, and present the most suitable talent for your business needs.'
    },
    {
      q: 'Do you provide temporary or contract staffing?',
      a: 'Yes, we offer temporary, contract, and permanent staffing solutions tailored to your operational timeline.'
    },
    {
      q: 'How do you ensure candidate quality?',
      a: 'We carefully screen each candidate through interviews, skill assessments, reference checking, and background audits to ensure they meet high industry standards.'
    },
    {
      q: 'Can you assist with bulk hiring or large-scale recruitment?',
      a: 'Yes, our team has the infrastructure to manage high-volume recruitment campaigns and seasonal expansions efficiently.'
    },
    {
      q: 'What industries do you serve?',
      a: 'We actively serve General Construction, Healthcare and Nursing support, Commercial Cleaning, Facilities Management, Payroll, administration, and corporate roles across the UK.'
    }
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <header className="hero-section section">
        <div className="container hero-grid">
          <div className="hero-content">
            <ScrollReveal>
              <span className="section-tag">Landsdown Recruitment</span>
              <h1 className="hero-title">Find Top Talent for Your Business</h1>
              <h3 className="hero-subtitle">Building stronger teams and flexible workforce solutions.</h3>
              <p className="hero-text">
                At Landsdown Recruitment, we help businesses find the talent that fits. From short-term staffing to permanent placements and end-to-end workforce support, we use real industry knowledge to make sure you have the right people in the right roles to move your business forward.
              </p>
              <div className="hero-actions">
                <Link to="/services/construction" className="btn btn-primary">Our Services</Link>
                <Link to="/contact?book=true" className="btn btn-secondary">Book Consultation</Link>
              </div>
            </ScrollReveal>
          </div>
          <div className="hero-visual">
            <ScrollReveal delay={200}>
              <div className="hero-image-wrapper">
                <DecorativeImage category="recruitment" title="Recruitment Specialists" index={1} aspectRatio="4/3" />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </header>

      {/* Feature Cards Section */}
      <section className="features-section section">
        <div className="container">
          <div className="feature-cards-grid">
            {featureCards.map((feat, idx) => (
              <ScrollReveal key={idx} delay={idx * 150}>
                <div className="card feature-card">
                  <span className="card-tag">{feat.tag}</span>
                  <h3 className="feature-card-title">{feat.title}</h3>
                  <p className="feature-card-desc">{feat.desc}</p>
                  <div className="feature-card-decor">0{idx + 1}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about-summary-section section">
        <div className="container about-grid">
          <div className="about-visuals">
            <ScrollReveal>
              <div className="about-images-container">
                <div className="about-img-1">
                  <DecorativeImage category="team" title="Expert Advisors" index={2} aspectRatio="1/1" />
                </div>
                <div className="about-img-2">
                  <DecorativeImage category="facilities" title="Sectors Covered" index={3} aspectRatio="1/1" />
                </div>
              </div>
            </ScrollReveal>
          </div>
          <div className="about-info">
            <ScrollReveal delay={200}>
              <span className="section-tag">Who We Are</span>
              <h2 className="section-title">About Us</h2>
              <h3 className="about-subtitle">Expert knowledge paired with workforce solutions according to your business needs.</h3>
              <div className="about-text-content">
                <p>
                  Landsdown Recruitment is a reliable partner for professional staffing and workforce solutions. We supply skilled, vetted personnel across key sectors including General Construction, Healthcare and Nursing, Cleaning Services, and Facilities Management.
                </p>
                <p>
                  Whether you need temporary cover or a long-term team, we provide dependable staff who help your business operate smoothly.
                </p>
                <p>
                  Quality, trust, and client satisfaction are at the core of what we do. From caring healthcare professionals and detail-focused cleaning teams to experienced tradespeople and capable facility staff, Landsdown Recruitment delivers the right talent for every role exactly when you need it.
                </p>
              </div>
              <Link to="/about" className="btn btn-primary">Learn More</Link>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-summary-section section" id="services">
        <div className="container">
          <div className="section-header text-center">
            <ScrollReveal>
              <span className="section-tag">Executive Placements</span>
              <h2 className="section-title">We Provide Executive Search Talent & Recruitment</h2>
            </ScrollReveal>
          </div>
          <div className="services-grid">
            {serviceCards.map((serv, idx) => (
              <ScrollReveal key={idx} delay={idx * 100}>
                <div className="card service-card">
                  <div className="service-card-image">
                    <DecorativeImage category={serv.category} title={serv.title} index={serv.index} aspectRatio="16/10" />
                  </div>
                  <div className="service-card-content">
                    <h3 className="service-title">{serv.title}</h3>
                    <p className="service-desc">{serv.desc}</p>
                    <Link to={serv.link} className="btn btn-outline-gold service-btn">Learn More</Link>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-choose-section section">
        <div className="container">
          <div className="section-header">
            <ScrollReveal>
              <span className="section-tag">Our Strengths</span>
              <h2 className="section-title">Why Choose Us</h2>
              <p className="section-subtitle">We offer a unique recruitment service focused on executive search talent.</p>
            </ScrollReveal>
          </div>
          <div className="why-grid">
            {whyChooseUs.map((item, idx) => (
              <ScrollReveal key={idx} delay={idx * 100}>
                <div className="card why-card">
                  <div className="why-icon-box">
                    <span className="why-num">0{idx + 1}</span>
                  </div>
                  <h3 className="why-title">{item.title}</h3>
                  <p className="why-desc">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section section">
        <div className="container faq-grid">
          <div className="faq-info-col">
            <ScrollReveal>
              <span className="section-tag">Common Queries</span>
              <h2 className="section-title">Frequently Asked Questions</h2>
              <p className="faq-side-text">
                Have questions about our process or sectors? Read through our FAQ guide. If you have any other queries, feel free to get in touch.
              </p>
              <Link to="/contact" className="btn btn-secondary">Get In Touch</Link>
            </ScrollReveal>
          </div>
          
          <div className="faq-list-col">
            {faqs.map((faq, idx) => (
              <ScrollReveal key={idx} delay={idx * 80}>
                <div className={`faq-accordion-item ${activeFaq === idx ? 'active' : ''}`}>
                  <button className="faq-question-btn" onClick={() => toggleFaq(idx)}>
                    <span>{faq.q}</span>
                    <svg className="faq-chevron" width="12" height="8" viewBox="0 0 12 8" fill="none"><path d="M1 1l5 5 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </button>
                  <div className="faq-answer-container">
                    <div className="faq-answer-text">
                      <p>{faq.a}</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-banner-section section">
        <div className="container">
          <ScrollReveal className="cta-wrapper card">
            <div className="cta-overlay-pattern"></div>
            <div className="cta-content">
              <span className="section-tag">Build Your Future Team</span>
              <h2 className="cta-heading">Ready to Get Executive Talent With Us?</h2>
              <p className="cta-paragraph">
                Let's build your workforce with reliable and qualified professionals. Get in touch with our recruitment specialists.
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
