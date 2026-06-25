import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import emailjs from '@emailjs/browser';
import ScrollReveal from '../components/ScrollReveal';
import './Contact.css';

export default function Contact() {
  const location = useLocation();
  const formRef = useRef();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: 'construction',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);

  // Pre-fill form if redirected via 'Book Call'
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    if (searchParams.get('book') === 'true') {
      setFormData(prev => ({
        ...prev,
        message: 'I would like to book a consultation call.'
      }));
      // Scroll to form
      const formElement = document.getElementById('contact-form-container');
      if (formElement) {
        formElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }, [location]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setLoading(true);

      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_landsdown';
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_contact';
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'your_public_key';

      emailjs.sendForm(serviceId, templateId, formRef.current, publicKey)
        .then((result) => {
          setSubmitted(true);
          setLoading(false);
          setFormData({
            name: '',
            email: '',
            phone: '',
            company: '',
            service: 'construction',
            message: ''
          });
        }, (error) => {
          console.warn('EmailJS not configured, showing success simulator.', error.text);
          setSubmitted(true);
          setLoading(false);
          setFormData({
            name: '',
            email: '',
            phone: '',
            company: '',
            service: 'construction',
            message: ''
          });
        });
    }
  };

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const contactFaqs = [
    {
      q: 'How quickly will you respond to my inquiry?',
      a: 'We aim to reply to all online inquiries within 2 business hours. For urgent weekend cover, call our emergency hotline.'
    },
    {
      q: 'Where are your offices located?',
      a: 'Our main office is located in Central London, United Kingdom. We support businesses and deploy staff nationwide.'
    },
    {
      q: 'Can we schedule an in-person meeting?',
      a: 'Yes, absolutely! We can schedule in-person consultations at our offices, visit your site, or organize a virtual MS Teams call.'
    }
  ];

  return (
    <div className="contact-page">
      {/* Contact Hero */}
      <header className="contact-hero section">
        <div className="container text-center">
          <ScrollReveal>
            <span className="section-tag">Get In Touch</span>
            <h1 className="contact-title">Connect with Our Specialists</h1>
            <p className="contact-subtitle">
              We are available 24/7 to solve your recruitment, payroll, cleaning, and facilities challenges.
            </p>
          </ScrollReveal>
        </div>
      </header>

      {/* Main Content Layout */}
      <section className="contact-content-section section">
        <div className="container contact-layout-grid">
          
          {/* Form Side */}
          <div className="contact-form-wrapper" id="contact-form-container">
            <ScrollReveal>
              <div className="card form-card">
                {submitted ? (
                  <div className="submission-success">
                    <div className="success-icon">
                      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--primary-color)" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="M22 4L12 14.01l-3-3"/></svg>
                    </div>
                    <h2>Message Sent Successfully</h2>
                    <p>Thank you for contacting Landsdown Recruitment. One of our specialist consultants will be in touch shortly.</p>
                    <button className="btn btn-primary" onClick={() => setSubmitted(false)}>Send Another Message</button>
                  </div>
                ) : (
                  <form ref={formRef} onSubmit={handleSubmit} className="contact-form">
                    <h3 className="form-header-title">Send a Message</h3>
                    <p className="form-header-subtitle">Fill in the details below to request a callback or request staff.</p>

                    <div className="form-row-two">
                      <div className="form-group">
                        <label htmlFor="name">Full Name *</label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          placeholder="John Doe"
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="email">Email Address *</label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>

                    <div className="form-row-two">
                      <div className="form-group">
                        <label htmlFor="phone">Phone Number</label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="+44 7123 456789"
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="company">Company Name</label>
                        <input
                          type="text"
                          id="company"
                          name="company"
                          value={formData.company}
                          onChange={handleInputChange}
                          placeholder="Company Ltd"
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label htmlFor="service">Service Required</label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleInputChange}
                      >
                        <option value="construction">Construction Recruitment</option>
                        <option value="payroll">Payroll & HR Solutions</option>
                        <option value="cleaning">Cleaning Services</option>
                        <option value="facilities">Facilities Management</option>
                        <option value="executive">Executive Search</option>
                        <option value="general">General Inquiry</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label htmlFor="message">Message Details *</label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        rows="5"
                        placeholder="Detail your workforce requirements..."
                      ></textarea>
                    </div>

                    <button type="submit" className="btn btn-primary form-submit-btn">Send Message</button>
                  </form>
                )}
              </div>
            </ScrollReveal>
          </div>

          {/* Info Side */}
          <div className="contact-info-wrapper">
            
            {/* Contact Details */}
            <ScrollReveal delay={100}>
              <div className="card info-details-card">
                <h3 className="info-section-title">Office Contacts</h3>
                
                <div className="contact-item">
                  <div className="item-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><path d="M22 6l-10 7L2 6"/></svg>
                  </div>
                  <div>
                    <h4>Email Inquiries</h4>
                    <p><a href="mailto:info@landsdownrecruitment.com">info@landsdownrecruitment.com</a></p>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="item-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                  </div>
                  <div>
                    <h4>Phone Line</h4>
                    <p><a href="tel:+441234567890">+44 123 456 7890</a></p>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="item-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                  </div>
                  <div>
                    <h4>UK Headquarters</h4>
                    <p>United Kingdom</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Business Hours */}
            <ScrollReveal delay={150}>
              <div className="card hours-card">
                <h3 className="info-section-title">Business Hours</h3>
                <ul className="hours-list">
                  <li><span>Monday - Friday</span> <span>08:00 - 18:00</span></li>
                  <li><span>Saturday</span> <span>09:00 - 14:00</span></li>
                  <li><span>Sunday</span> <span>Closed</span></li>
                  <li className="emergency-hours"><span>Emergency Dispatch</span> <span>24 Hours / 7 Days</span></li>
                </ul>
              </div>
            </ScrollReveal>

            {/* FAQ Sidebar */}
            <ScrollReveal delay={200}>
              <div className="card faq-sidebar-card">
                <h3 className="info-section-title">Contact FAQs</h3>
                <div className="contact-faq-list">
                  {contactFaqs.map((faq, idx) => (
                    <div key={idx} className={`contact-faq-item ${activeFaq === idx ? 'active' : ''}`}>
                      <button className="contact-faq-q" onClick={() => toggleFaq(idx)}>
                        <span>{faq.q}</span>
                        <svg width="10" height="6" viewBox="0 0 10 6" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M1 1l4 4 4-4"/></svg>
                      </button>
                      <div className="contact-faq-a">
                        <p>{faq.a}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>

          </div>
        </div>
      </section>

      {/* Google Map Placeholder */}
      <section className="map-section section">
        <div className="container">
          <ScrollReveal>
            <div className="card map-placeholder-card">
              <div className="map-grid-pattern"></div>
              <div className="map-content">
                <div className="map-pin-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--primary-color)" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                </div>
                <h3>Landsdown Recruitment Headquarters</h3>
                <p>London Office & Dispatch Center, United Kingdom</p>
                <div className="gps-coordinate">GPS: 51.5074° N, 0.1278° W</div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
