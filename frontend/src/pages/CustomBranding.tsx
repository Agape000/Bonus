// pages/CustomBranding.tsx
import React from 'react';
import './CustomBranding.css';

interface CustomBrandingProps {
  openQuoteModal: (product?: string) => void;
}

const CustomBranding: React.FC<CustomBrandingProps> = ({ openQuoteModal }) => {
  const brandingBenefits = [
    {
      icon: '👁️',
      title: 'Brand Visibility',
      description: 'Every envelope becomes a touchpoint for your brand'
    },
    {
      icon: '🏢',
      title: 'Professionalism',
      description: 'Creates a professional image for your correspondence'
    },
    {
      icon: '🎯',
      title: 'Marketing Tool',
      description: 'Turns ordinary mail into marketing material'
    },
    {
      icon: '🛡️',
      title: 'Security',
      description: 'Custom envelopes are harder to counterfeit'
    },
    {
      icon: '💼',
      title: 'Consistency',
      description: 'Matches your other branded materials'
    },
    {
      icon: '📈',
      title: 'ROI',
      description: 'Low cost for high-impact branding'
    }
  ];

  const industries = [
    {
      name: 'Corporate',
      examples: ['Letterheads', 'Invoices', 'Reports', 'Legal documents']
    },
    {
      name: 'Marketing',
      examples: ['Direct mail', 'Promotions', 'Newsletters', 'Catalogs']
    },
    {
      name: 'Financial',
      examples: ['Statements', 'Credit cards', 'Confidential mail', 'Bank correspondence']
    },
    {
      name: 'Healthcare',
      examples: ['Patient letters', 'Medical reports', 'Prescriptions', 'Lab results']
    },
    {
      name: 'Education',
      examples: ['Admissions', 'Transcripts', 'Newsletters', 'Event invitations']
    },
    {
      name: 'E-commerce',
      examples: ['Shipping mailers', 'Order confirmations', 'Returns', 'Thank you notes']
    }
  ];

  const printingMethods = [
    {
      method: 'Offset Printing',
      bestFor: 'Large quantities, high-quality color',
      details: 'Most cost-effective for bulk orders, excellent color reproduction'
    },
    {
      method: 'Digital Printing',
      bestFor: 'Short runs, variable data',
      details: 'Quick turnaround, perfect for personalized envelopes'
    },
    {
      method: 'Foil Stamping',
      bestFor: 'Premium look, luxury branding',
      details: 'Metallic finishes for high-end appearance'
    },
    {
      method: 'Embossing',
      bestFor: 'Tactile experience, elegance',
      details: 'Raised printing for sophisticated touch'
    }
  ];

  const processSteps = [
    {
      step: 1,
      title: 'Consultation & Design',
      description: 'We discuss your requirements and help prepare your artwork'
    },
    {
      step: 2,
      title: 'Proof Approval',
      description: 'You review and approve digital proofs before production'
    },
    {
      step: 3,
      title: 'Plate Making',
      description: 'Printing plates are created for your specific design'
    },
    {
      step: 4,
      title: 'Production',
      description: 'Envelopes are manufactured with quality checks throughout'
    },
    {
      step: 5,
      title: 'Finishing',
      description: 'Any special finishes (foil, embossing) are applied'
    },
    {
      step: 6,
      title: 'Quality Control & Shipping',
      description: 'Final inspection and careful packaging for delivery'
    }
  ];

  return (
    <div className="custom-branding-page">
      {/* Hero Section */}
      <section className="page-hero">
        <div className="container">
          <h1>Custom Branding Services</h1>
          <p className="hero-subtitle">
            Transform your envelopes into powerful brand ambassadors with professional printing and customization
          </p>
          <button 
            className="btn btn-primary btn-large"
            onClick={() => openQuoteModal('Custom Branding Service')}
          >
            Get Branding Quote
          </button>
        </div>
      </section>

      {/* Introduction */}
      <section className="section intro-section">
        <div className="container">
          <div className="intro-content">
            <div className="intro-text">
              <h2>Why Brand Your Envelopes?</h2>
              <p>
                In today's competitive business environment, every touchpoint matters. 
                Custom branded envelopes create a professional first impression before 
                your recipient even opens the mail. They reinforce brand identity, 
                increase recognition, and add perceived value to your correspondence.
              </p>
              <p>
                Whether it's a simple logo imprint or full-color artwork, branded 
                envelopes tell your customers that you pay attention to detail and 
                value quality in every aspect of your business.
              </p>
            </div>
            <div className="intro-stats">
              <div className="stat">
                <div className="stat-number">94%</div>
                <div className="stat-label">First impressions influenced by envelope design</div>
              </div>
              <div className="stat">
                <div className="stat-number">65%</div>
                <div className="stat-label">Higher open rates for branded mail</div>
              </div>
              <div className="stat">
                <div className="stat-number">40%</div>
                <div className="stat-label">Cost effective vs other marketing channels</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section benefits-section">
        <div className="container">
          <h2 className="section-title">Benefits of Custom Branding</h2>
          <div className="benefits-grid">
            {brandingBenefits.map((benefit, index) => (
              <div key={index} className="benefit-card">
                <div className="benefit-icon">{benefit.icon}</div>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Served */}
      <section className="section industries-section">
        <div className="container">
          <h2 className="section-title">Industries We Serve</h2>
          <p className="section-subtitle">
            Custom envelope solutions for every sector
          </p>
          
          <div className="industries-grid">
            {industries.map((industry, index) => (
              <div key={index} className="industry-card">
                <h3>{industry.name}</h3>
                <ul className="industry-examples">
                  {industry.examples.map((example, idx) => (
                    <li key={idx}>{example}</li>
                  ))}
                </ul>
                <button 
                  className="btn btn-secondary"
                  onClick={() => openQuoteModal(`${industry.name} Branding`)}
                >
                  View {industry.name} Samples
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Printing Methods */}
      <section className="section printing-section">
        <div className="container">
          <h2 className="section-title">Printing Methods</h2>
          <div className="printing-methods">
            {printingMethods.map((method, index) => (
              <div key={index} className="method-card">
                <div className="method-header">
                  <h3>{method.method}</h3>
                  <span className="method-tag">{method.bestFor}</span>
                </div>
                <p>{method.details}</p>
                <div className="method-details">
                  <div className="detail">
                    <span className="detail-label">Minimum Quantity:</span>
                    <span className="detail-value">
                      {method.method === 'Digital Printing' ? '500 pieces' : '5,000 pieces'}
                    </span>
                  </div>
                  <div className="detail">
                    <span className="detail-label">Best For:</span>
                    <span className="detail-value">{method.bestFor}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section process-section">
        <div className="container">
          <h2 className="section-title">Our Branding Process</h2>
          <div className="process-timeline">
            {processSteps.map((step, index) => (
              <div key={index} className="process-step">
                <div className="step-number">{step.step}</div>
                <div className="step-content">
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
                {index < processSteps.length - 1 && (
                  <div className="step-connector"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* File Guidelines */}
      <section className="section guidelines-section">
        <div className="container">
          <h2 className="section-title">File Preparation Guidelines</h2>
          <div className="guidelines-content">
            <div className="guideline-category">
              <h3>Preferred Formats</h3>
              <ul>
                <li><strong>Vector Files:</strong> .AI, .EPS, .PDF (with fonts outlined)</li>
                <li><strong>Raster Files:</strong> .PSD, .TIFF (300+ DPI, CMYK)</li>
                <li><strong>Other Formats:</strong> High-res .JPG, .PNG</li>
              </ul>
            </div>
            
            <div className="guideline-category">
              <h3>Color Requirements</h3>
              <ul>
                <li><strong>CMYK:</strong> For full-color printing</li>
                <li><strong>Pantone:</strong> For spot color matching</li>
                <li><strong>Resolution:</strong> 300 DPI minimum</li>
                <li><strong>Bleed:</strong> 3mm bleed area recommended</li>
              </ul>
            </div>
            
            <div className="guideline-category">
              <h3>Design Tips</h3>
              <ul>
                <li>Keep important elements 5mm from edges</li>
                <li>Convert fonts to outlines/curves</li>
                <li>Include all linked images</li>
                <li>Specify Pantone colors if exact matching needed</li>
              </ul>
            </div>
          </div>
          
          <div className="design-help">
            <h3>Need Design Help?</h3>
            <p>
              Our design team can help prepare your artwork for printing. 
              Contact us for design services starting at $99.
            </p>
            <button 
              className="btn btn-secondary"
              onClick={() => openQuoteModal('Design Services')}
            >
              Request Design Help
            </button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Brand Your Envelopes?</h2>
            <p>
              Get a free consultation and quote for your custom branding project. 
              Our experts will guide you through the process and ensure perfect results.
            </p>
            <div className="cta-buttons">
              <button 
                className="btn btn-primary btn-large"
                onClick={() => openQuoteModal('Custom Branding Project')}
              >
                Start Your Branding Project
              </button>
              <button 
                className="btn btn-secondary"
                onClick={() => openQuoteModal('Branding Samples')}
              >
                Request Sample Pack
              </button>
            </div>
            <div className="cta-features">
              <div className="feature">Free digital proof</div>
              <div className="feature">No setup fees over 10,000 pieces</div>
              <div className="feature">Expert design assistance</div>
              <div className="feature">Quick turnaround</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CustomBranding;