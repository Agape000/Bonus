// pages/CustomizedEnvelopes.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import './CustomizedEnvelopes.css';

interface CustomizedEnvelopesProps {
  openQuoteModal: (product?: string) => void;
}

const CustomizedEnvelopes: React.FC<CustomizedEnvelopesProps> = ({ openQuoteModal }) => {
  const customizationOptions = [
    {
      category: 'Size & Shape',
      options: ['Standard sizes (C4, DL, C5)', 'Custom dimensions', 'Square envelopes', 'Booklet envelopes']
    },
    {
      category: 'Paper Type',
      options: ['Premium 100gsm+', 'Recycled eco-paper', 'Colored paper', 'Textured finishes']
    },
    {
      category: 'Printing Method',
      options: ['Offset printing', 'Digital printing', 'Foil stamping', 'Embossing']
    },
    {
      category: 'Colors & Design',
      options: ['Full-color printing', 'Pantone matching', 'Spot colors', 'CMYK process']
    }
  ];

  const brandingExamples = [
    {
      before: 'Plain white envelope',
      after: 'Logo + company colors + contact info',
      industry: 'Corporate'
    },
    {
      before: 'Standard window envelope',
      after: 'Branded window + marketing message',
      industry: 'Marketing'
    },
    {
      before: 'Generic brown envelope',
      after: 'Custom printing + security features',
      industry: 'Legal'
    }
  ];

  return (
    <div className="customized-envelopes">
      {/* Hero Section */}
      <section className="page-hero">
        <div className="container">
          <h1>Customized Envelopes</h1>
          <p className="hero-subtitle">
            Transform your envelopes into powerful brand ambassadors with full customization
          </p>
          <button 
            className="btn btn-primary"
            onClick={() => openQuoteModal('Custom Envelopes')}
          >
            Request Custom Quote
          </button>
        </div>
      </section>

      {/* What is Custom Branding */}
      <section className="section">
        <div className="container">
          <div className="branding-explanation">
            <h2>What is Custom Branding?</h2>
            <p className="lead-text">
              Custom branding involves printing your company's logo, colors, and contact information 
              directly onto your envelopes. This transforms ordinary mail into a professional 
              marketing tool that enhances brand recognition and credibility.
            </p>
            
            <div className="benefits-grid">
              <div className="benefit">
                <div className="benefit-icon">🏢</div>
                <h3>Professional Image</h3>
                <p>Create a lasting impression with professionally branded correspondence</p>
              </div>
              <div className="benefit">
                <div className="benefit-icon">📈</div>
                <h3>Brand Recognition</h3>
                <p>Every envelope becomes a marketing opportunity for your brand</p>
              </div>
              <div className="benefit">
                <div className="benefit-icon">🛡️</div>
                <h3>Security</h3>
                <p>Custom envelopes are harder to counterfeit for sensitive documents</p>
              </div>
              <div className="benefit">
                <div className="benefit-icon">💼</div>
                <h3>Versatility</h3>
                <p>Suitable for invoices, marketing mail, legal documents, and more</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Customization Options */}
      <section className="section options-section">
        <div className="container">
          <h2 className="section-title">Customization Options</h2>
          <div className="options-grid">
            {customizationOptions.map((option, index) => (
              <div key={index} className="option-card">
                <h3>{option.category}</h3>
                <ul className="option-list">
                  {option.options.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Before/After Gallery */}
      <section className="section gallery-section">
        <div className="container">
          <h2 className="section-title">Branding Examples</h2>
          <div className="gallery-grid">
            {brandingExamples.map((example, index) => (
              <div key={index} className="example-card">
                <div className="example-side">
                  <h4>Before</h4>
                  <div className="example-visual before">
                    <div className="envelope-placeholder">
                      {example.before}
                    </div>
                  </div>
                </div>
                <div className="example-arrow">→</div>
                <div className="example-side">
                  <h4>After</h4>
                  <div className="example-visual after">
                    <div className="envelope-placeholder branded">
                      {example.after}
                    </div>
                    <div className="industry-badge">{example.industry}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section process-section">
        <div className="container">
          <h2 className="section-title">Customization Process</h2>
          <div className="process-steps">
            <div className="step">
              <div className="step-number">1</div>
              <h3>Consultation</h3>
              <p>Discuss your requirements and receive expert advice</p>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <h3>Design</h3>
              <p>Create or adapt your artwork for envelope printing</p>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <h3>Proof</h3>
              <p>Review digital proof before production begins</p>
            </div>
            <div className="step">
              <div className="step-number">4</div>
              <h3>Production</h3>
              <p>Manufacturing with quality control at every stage</p>
            </div>
            <div className="step">
              <div className="step-number">5</div>
              <h3>Delivery</h3>
              <p>Careful packaging and timely delivery</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Brand Your Envelopes?</h2>
            <p>Get a free quote and expert consultation for your custom envelope project</p>
            <div className="cta-buttons">
              <button 
                className="btn btn-primary btn-large"
                onClick={() => openQuoteModal('Custom Branding')}
              >
                Request Custom Quote
              </button>
              <button 
                className="btn btn-secondary"
                onClick={() => openQuoteModal()}
              >
                Contact Sales Team
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CustomizedEnvelopes;