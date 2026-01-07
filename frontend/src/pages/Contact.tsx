// pages/Contact.tsx - Updated with proper className usage
import React, { useState } from 'react';
import './Contact.css';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const locations = [
    {
      type: 'Factory & HQ',
      address: '123 Industrial Zone, Manufacturing District, City, Country 12345',
      phone: '+1 (555) 123-4567',
      email: 'factory@envfactory.com',
      hours: 'Mon-Fri: 8:00 AM - 6:00 PM\nSat: 9:00 AM - 2:00 PM'
    },
    {
      type: 'Sales Office',
      address: '456 Business Ave, Downtown, City, Country 12345',
      phone: '+1 (555) 987-6543',
      email: 'sales@envfactory.com',
      hours: 'Mon-Fri: 9:00 AM - 5:00 PM'
    }
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic here
    console.log('Contact form submitted:', formData);
    alert('Thank you for your message. We will contact you shortly.');
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  return (
    <div className="contact">
      {/* Hero Section */}
      <section className="page-hero">
        <div className="container">
          <h1>Contact Us</h1>
          <p className="hero-subtitle">
            Get in touch with our team for quotes, support, or partnership inquiries
          </p>
        </div>
      </section>

      <section className="section contact-section">
        <div className="container">
          <div className="contact-grid">
            {/* Contact Information */}
            <div className="contact-info">
              <h2>Get in Touch</h2>
              <p className="contact-intro">
                We're here to help with your envelope needs. Reach out through any channel below.
              </p>

              <div className="contact-methods">
                <div className="contact-method">
                  <div className="method-icon">📞</div>
                  <div className="method-content">
                    <h3>Phone</h3>
                    <p>+1 (555) 123-4567</p>
                    <small>Mon-Fri 8AM-6PM</small>
                  </div>
                </div>

                <div className="contact-method">
                  <div className="method-icon">✉️</div>
                  <div className="method-content">
                    <h3>Email</h3>
                    <p>info@envfactory.com</p>
                    <small>Response within 24 hours</small>
                  </div>
                </div>

                <div className="contact-method">
                  <div className="method-icon">💬</div>
                  <div className="method-content">
                    <h3>WhatsApp</h3>
                    <p>+1 (555) 987-6543</p>
                    <small>Quick responses</small>
                  </div>
                </div>

                <div className="contact-method">
                  <div className="method-icon">🏢</div>
                  <div className="method-content">
                    <h3>Visit Us</h3>
                    <p>123 Industrial Zone</p>
                    <small>By appointment only</small>
                  </div>
                </div>
              </div>

              <div className="social-links">
                <h3>Follow Us</h3>
                <div className="social-icons">
                  <a href="#" className="social-icon" aria-label="Instagram">
                    📷
                  </a>
                  <a href="#" className="social-icon" aria-label="Facebook">
                    📘
                  </a>
                  <a href="#" className="social-icon" aria-label="LinkedIn">
                    💼
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form-container">
              <h2>Send a Message</h2>
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone">Phone Number *</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                  >
                    <option value="">Select a subject</option>
                    <option value="quote">Request a Quote</option>
                    <option value="support">Technical Support</option>
                    <option value="partnership">Partnership Inquiry</option>
                    <option value="general">General Question</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    required
                    placeholder="How can we help you today?"
                  />
                </div>

                <button type="submit" className="btn btn-primary">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Locations Section */}
      <section className="section locations-section">
        <div className="container">
          <h2 className="section-title">Our Locations</h2>
          <div className="locations-grid">
            {locations.map((location, index) => (
              <div key={index} className="location-card">
                <div className="location-header">
                  <h3>{location.type}</h3>
                </div>
                <div className="location-content">
                  <div className="location-detail">
                    <span className="detail-label">📍</span>
                    <div>
                      <strong>Address:</strong>
                      <p>{location.address}</p>
                    </div>
                  </div>
                  <div className="location-detail">
                    <span className="detail-label">📞</span>
                    <div>
                      <strong>Phone:</strong>
                      <p>{location.phone}</p>
                    </div>
                  </div>
                  <div className="location-detail">
                    <span className="detail-label">✉️</span>
                    <div>
                      <strong>Email:</strong>
                      <p>{location.email}</p>
                    </div>
                  </div>
                  <div className="location-detail">
                    <span className="detail-label">🕐</span>
                    <div>
                      <strong>Hours:</strong>
                      <pre>{location.hours}</pre>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="map-section">
        <div className="container">
          <h2>Find Us</h2>
          <div className="map-container">
            <div className="map-placeholder">
              <div className="map-fallback">
                <h3>Factory Location</h3>
                <p>📍 123 Industrial Zone, Manufacturing District</p>
                <p>📞 +1 (555) 123-4567</p>
                <a 
                  href="https://maps.google.com/?q=123+Industrial+Zone" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;