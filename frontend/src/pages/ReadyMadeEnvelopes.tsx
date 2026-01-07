// pages/ReadyMadeEnvelopes.tsx
import React from 'react';
import './ReadyMadeEnvelopes.css';

interface ReadyMadeEnvelopesProps {
  openQuoteModal: (product?: string) => void;
}

const ReadyMadeEnvelopes: React.FC<ReadyMadeEnvelopesProps> = ({ openQuoteModal }) => {
  const envelopeTypes = [
    {
      id: 'c4-standard',
      name: 'C4 Business Envelopes',
      description: 'Standard size for A4 documents without folding',
      specs: ['Size: 229 x 324 mm', 'Paper: 90gsm White', 'Seal: Gummed', 'Color: White'],
      minQuantity: '1,000 pieces',
      price: '$0.15 - $0.25 each',
      image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=300&fit=crop'
    },
    {
      id: 'dl-window',
      name: 'DL Window Envelopes',
      description: 'Most popular for invoices, statements, and letters',
      specs: ['Size: 110 x 220 mm', 'Window: 40 x 90 mm', 'Paper: 80gsm', 'Seal: Self-adhesive'],
      minQuantity: '2,000 pieces',
      price: '$0.12 - $0.20 each',
      image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400&h=300&fit=crop'
    },
    {
      id: 'c5-standard',
      name: 'C5 Envelopes',
      description: 'Perfect for A5 documents and folded A4',
      specs: ['Size: 162 x 229 mm', 'Paper: 100gsm', 'Colors: White, Ivory', 'Seal: Gummed'],
      minQuantity: '1,500 pieces',
      price: '$0.10 - $0.18 each',
      image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=300&fit=crop'
    },
    {
      id: 'c6-greeting',
      name: 'C6 Greeting Card Envelopes',
      description: 'Ideal for greeting cards and invitations',
      specs: ['Size: 114 x 162 mm', 'Paper: 120gsm Colored', 'Colors: Various', 'Finish: Smooth'],
      minQuantity: '500 pieces',
      price: '$0.08 - $0.15 each',
      image: 'https://images.unsplash.com/photo-1596524430615-b46475ddff6e?w=400&h=300&fit=crop'
    },
    {
      id: 'padded-small',
      name: 'Small Padded Mailers',
      description: 'Bubble-lined protective envelopes for small items',
      specs: ['Size: 150 x 200 mm', 'Material: Kraft paper + bubble', 'Closure: Self-sealing', 'Water-resistant'],
      minQuantity: '200 pieces',
      price: '$0.25 - $0.40 each',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop'
    },
    {
      id: 'kraft-brown',
      name: 'Kraft Brown Envelopes',
      description: 'Eco-friendly natural brown envelopes',
      specs: ['Size: Various', 'Paper: 90gsm Kraft', 'Seal: Gummed', 'Eco-friendly'],
      minQuantity: '1,000 pieces',
      price: '$0.10 - $0.16 each',
      image: 'https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w=400&h=300&fit=crop'
    },
    {
      id: 'clasp-large',
      name: 'Large Clasp Envelopes',
      description: 'Secure envelopes with metal clasps for important documents',
      specs: ['Size: 240 x 330 mm', 'Material: Heavy-duty paper', 'Closure: Metal clasp', 'Reusable'],
      minQuantity: '500 pieces',
      price: '$0.35 - $0.50 each',
      image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&h=300&fit=crop'
    },
    {
      id: 'colored-assorted',
      name: 'Colored Envelopes Assorted',
      description: 'Vibrant colored envelopes for marketing and branding',
      specs: ['Colors: Red, Blue, Green, Yellow', 'Paper: 100gsm', 'Size: DL & C5', 'Seal: Gummed'],
      minQuantity: '1,000 pieces',
      price: '$0.18 - $0.28 each',
      image: 'https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?w=400&h=300&fit=crop'
    }
  ];

  const sizeChart = [
    { size: 'C4', dimensions: '229 x 324 mm', use: 'A4 documents unfolded' },
    { size: 'C5', dimensions: '162 x 229 mm', use: 'A5 documents or folded A4' },
    { size: 'DL', dimensions: '110 x 220 mm', use: 'Standard business letters' },
    { size: 'C6', dimensions: '114 x 162 mm', use: 'Greeting cards, invitations' },
    { size: 'C7/6', dimensions: '81 x 162 mm', use: 'Small cards, notes' }
  ];

  const handleWhatsAppOrder = (productName: string) => {
    const message = `I'm interested in ordering ${productName}. Please provide availability and pricing.`;
    window.open(`https://wa.me/1234567890?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="ready-made-page">
      {/* Hero Section */}
      <section className="page-hero">
        <div className="container">
          <h1>Ready-Made Envelopes</h1>
          <p className="hero-subtitle">
            Standard envelopes available for immediate order. Quick delivery, competitive pricing.
          </p>
          <div className="hero-buttons">
            <button 
              className="btn btn-primary"
              onClick={() => openQuoteModal('Ready-Made Envelopes')}
            >
              Request Catalog & Pricing
            </button>
            <button 
              className="btn btn-whatsapp"
              onClick={() => handleWhatsAppOrder('Ready-Made Envelopes')}
            >
              📱 Order via WhatsApp
            </button>
          </div>
        </div>
      </section>

      {/* Catalog Section */}
      <section className="section catalog-section">
        <div className="container">
          <div className="catalog-header">
            <h2>Envelope Catalog</h2>
            <p>Select from our range of standard envelopes. All items are in stock for quick delivery.</p>
          </div>

          <div className="catalog-grid">
            {envelopeTypes.map((envelope) => (
              <div key={envelope.id} className="envelope-card">
                <div className="envelope-image">
                  <img src={envelope.image} alt={envelope.name} />
                </div>
                <div className="envelope-content">
                  <h3>{envelope.name}</h3>
                  <p className="envelope-description">{envelope.description}</p>
                  
                  <div className="envelope-specs">
                    <h4>Specifications:</h4>
                    <ul>
                      {envelope.specs.map((spec, index) => (
                        <li key={index}>{spec}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="envelope-info">
                    <div className="info-item">
                      <span className="info-label">Minimum Order:</span>
                      <span className="info-value">{envelope.minQuantity}</span>
                    </div>
                    <div className="info-item">
                      <span className="info-label">Price Range:</span>
                      <span className="info-value price">{envelope.price}</span>
                    </div>
                  </div>
                  
                  <div className="envelope-actions">
                    <button 
                      className="btn btn-primary"
                      onClick={() => openQuoteModal(envelope.name)}
                    >
                      Request Quote
                    </button>
                    <button 
                      className="btn btn-whatsapp"
                      onClick={() => handleWhatsAppOrder(envelope.name)}
                    >
                      WhatsApp Order
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Size Chart */}
      <section className="section size-chart-section">
        <div className="container">
          <h2 className="section-title">Standard Size Chart</h2>
          <div className="size-chart">
            <table className="size-table">
              <thead>
                <tr>
                  <th>Size Code</th>
                  <th>Dimensions (mm)</th>
                  <th>Common Use</th>
                </tr>
              </thead>
              <tbody>
                {sizeChart.map((item, index) => (
                  <tr key={index}>
                    <td><strong>{item.size}</strong></td>
                    <td>{item.dimensions}</td>
                    <td>{item.use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Bulk Order Info */}
      <section className="section bulk-info-section">
        <div className="container">
          <div className="bulk-info-content">
            <div className="bulk-info-text">
              <h2>Bulk Order Benefits</h2>
              <div className="bulk-benefits">
                <div className="benefit">
                  <div className="benefit-icon">💰</div>
                  <div className="benefit-content">
                    <h3>Volume Discounts</h3>
                    <p>Significant savings on orders over 5,000 pieces</p>
                  </div>
                </div>
                <div className="benefit">
                  <div className="benefit-icon">🚚</div>
                  <div className="benefit-content">
                    <h3>Free Shipping</h3>
                    <p>Free delivery on orders over 10,000 pieces</p>
                  </div>
                </div>
                <div className="benefit">
                  <div className="benefit-icon">⚡</div>
                  <div className="benefit-content">
                    <h3>Priority Production</h3>
                    <p>Faster turnaround for bulk orders</p>
                  </div>
                </div>
                <div className="benefit">
                  <div className="benefit-icon">🎯</div>
                  <div className="benefit-content">
                    <h3>Custom Packaging</h3>
                    <p>Bulk packaging options available</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bulk-info-action">
              <div className="action-card">
                <h3>Ready to Order?</h3>
                <p>Contact us for bulk pricing and custom requirements</p>
                <div className="action-buttons">
                  <button 
                    className="btn btn-primary"
                    onClick={() => openQuoteModal('Bulk Ready-Made')}
                  >
                    Get Bulk Quote
                  </button>
                  <button 
                    className="btn btn-whatsapp"
                    onClick={() => handleWhatsAppOrder('Bulk Order')}
                  >
                    📱 Quick Quote via WhatsApp
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section faq-section">
        <div className="container">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <div className="faq-grid">
            <div className="faq-item">
              <h3>What is the minimum order quantity?</h3>
              <p>Minimum quantities vary by product type, typically starting from 500-2,000 pieces depending on the envelope type.</p>
            </div>
            <div className="faq-item">
              <h3>How long does delivery take?</h3>
              <p>Ready-made envelopes are typically shipped within 3-5 business days for standard orders. Express options available.</p>
            </div>
            <div className="faq-item">
              <h3>Can I get samples?</h3>
              <p>Yes! We provide free samples of our standard envelopes. Contact us to request a sample pack.</p>
            </div>
            <div className="faq-item">
              <h3>Do you offer customization on ready-made envelopes?</h3>
              <p>Yes, we can add simple printing (logo, address) to our ready-made envelopes. Minimum quantities apply.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ReadyMadeEnvelopes;