// components/Footer.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

interface FooterProps {
  openQuoteModal: (product?: string) => void;
}

const Footer: React.FC<FooterProps> = ({ openQuoteModal }) => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { path: '/', label: 'Home' },
    { path: '/products', label: 'Products' },
    { path: '/customized-envelopes', label: 'Custom Envelopes' },
    { path: '/ready-made-envelopes', label: 'Ready-Made' },
    { path: '/about', label: 'About Us' },
    { path: '/contact', label: 'Contact' }
  ];

  const serviceLinks = [
    { path: '/custom-branding', label: 'Custom Branding' },
    { path: '#', label: 'Bulk Orders' },
    { path: '#', label: 'Sample Request' },
    { path: '#', label: 'File Guidelines' },
    { path: '#', label: 'Shipping Info' }
  ];

  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="container">
          <div className="footer-grid">
            {/* Company Info */}
            <div className="footer-section">
              <div className="footer-logo">
                <h2>Env<span>Factory</span></h2>
                <p>Premium Envelope Manufacturing</p>
              </div>
              <p className="footer-description">
                High-quality custom and ready-made envelopes for businesses worldwide. 
                Professional printing, fast turnaround, exceptional service.
              </p>
              <div className="footer-contacts">
                <p>📞 +1 (555) 123-4567</p>
                <p>✉️ info@envfactory.com</p>
                <p>📍 123 Industrial Zone, Manufacturing District</p>
              </div>
            </div>

            {/* Quick Links */}
            <div className="footer-section">
              <h3>Quick Links</h3>
              <ul className="footer-links">
                {quickLinks.map((link) => (
                  <li key={link.path}>
                    <Link to={link.path}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="footer-section">
              <h3>Services</h3>
              <ul className="footer-links">
                {serviceLinks.map((link) => (
                  <li key={link.path}>
                    <Link to={link.path}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA Section */}
            <div className="footer-section">
              <h3>Need a Quote?</h3>
              <p>Get a free quote for your custom or bulk envelope order</p>
              <button 
                className="btn btn-primary"
                onClick={() => openQuoteModal()}
              >
                Request Quote
              </button>
              <div className="footer-social">
                <h4>Follow Us</h4>
                <div className="social-icons">
                  <a href="#" className="social-icon" aria-label="WhatsApp">
                    💬
                  </a>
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
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-content">
            <p>&copy; {currentYear} EnvFactory. All rights reserved.</p>
            <div className="footer-legal">
              <Link to="#">Privacy Policy</Link>
              <Link to="#">Terms of Service</Link>
              <Link to="#">Cookie Policy</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;