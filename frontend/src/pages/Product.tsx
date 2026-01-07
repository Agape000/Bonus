// pages/Products.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import './Product.css';

interface ProductsProps {
  openQuoteModal: (product?: string) => void;
}

const Products: React.FC<ProductsProps> = ({ openQuoteModal }) => {
  const productCategories = [
    {
      id: 'custom',
      title: 'Customized Envelopes',
      description: 'Fully customizable envelopes with your branding, logo, and specifications',
      features: [
        'Logo printing',
        'Custom sizes',
        'Company colors',
        'Special finishes'
      ],
      image: 'https://images.unsplash.com/photo-1596524430615-b46475ddff6e?w=600&h=400&fit=crop',
      link: '/customized-envelopes',
      cta: 'Request Custom Quote'
    },
    {
      id: 'ready-made',
      title: 'Ready-Made Envelopes',
      description: 'Standard envelopes available for quick delivery in various sizes and styles',
      features: [
        'Standard sizes',
        'Immediate availability',
        'Bulk discounts',
        'Multiple colors'
      ],
      image: 'https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w=600&h=400&fit=crop',
      link: '/ready-made-envelopes',
      cta: 'View Catalog'
    },
    {
      id: 'window',
      title: 'Window Envelopes',
      description: 'Professional envelopes with transparent windows for addresses',
      features: [
        'Various window positions',
        'Clear film',
        'Professional look',
        'Time-saving'
      ],
      image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&h=400&fit=crop',
      link: '/product/window-envelopes',
      cta: 'Get Details'
    },
    {
      id: 'padded',
      title: 'Padded Envelopes',
      description: 'Protective mailers with bubble lining for fragile items',
      features: [
        'Bubble cushioning',
        'Water-resistant',
        'Self-sealing',
        'Various sizes'
      ],
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop',
      link: '/product/padded-envelopes',
      cta: 'Get Details'
    },
    {
      id: 'eco-friendly',
      title: 'Eco-Friendly Envelopes',
      description: 'Sustainable envelopes made from recycled and biodegradable materials',
      features: [
        'Recycled paper',
        'Biodegradable',
        'FSC certified',
        'Eco-friendly inks'
      ],
      image: 'https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?w=600&h=400&fit=crop',
      link: '/product/eco-envelopes',
      cta: 'Learn More'
    },
    {
      id: 'specialty',
      title: 'Specialty Envelopes',
      description: 'Unique envelopes for specific industries and applications',
      features: [
        'Security features',
        'Tyvek material',
        'Clasp envelopes',
        'Banker\'s envelopes'
      ],
      image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=600&h=400&fit=crop',
      link: '/product/specialty-envelopes',
      cta: 'Get Details'
    }
  ];

  const popularProducts = [
    {
      id: 'c4-business',
      name: 'C4 Business Envelopes',
      description: 'Standard C4 size for A4 documents',
      price: 'From $0.15 each',
      minOrder: '1,000 pieces',
      image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w-400&h=300&fit=crop'
    },
    {
      id: 'dl-window',
      name: 'DL Window Envelopes',
      description: 'Most popular for invoices and statements',
      price: 'From $0.12 each',
      minOrder: '2,000 pieces',
      image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w-400&h=300&fit=crop'
    },
    {
      id: 'custom-logo',
      name: 'Custom Logo Printing',
      description: 'Add your logo to any envelope',
      price: 'Custom quote',
      minOrder: '5,000 pieces',
      image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w-400&h=300&fit=crop'
    }
  ];

  return (
    <div className="products-page">
      {/* Hero Section */}
      <section className="page-hero">
        <div className="container">
          <h1>Our Products</h1>
          <p className="hero-subtitle">
            Discover our comprehensive range of envelope solutions for every business need
          </p>
        </div>
      </section>

      {/* Categories Section */}
      <section className="section categories-section">
        <div className="container">
          <h2 className="section-title">Browse by Category</h2>
          <p className="section-subtitle">
            Select a category to explore our envelope solutions
          </p>
          
          <div className="categories-grid">
            {productCategories.map((category) => (
              <div key={category.id} className="category-card">
                <div className="category-image">
                  <img src={category.image} alt={category.title} />
                </div>
                <div className="category-content">
                  <h3>{category.title}</h3>
                  <p>{category.description}</p>
                  
                  <div className="category-features">
                    <ul>
                      {category.features.map((feature, index) => (
                        <li key={index}>{feature}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="category-actions">
                    <Link to={category.link} className="btn btn-primary">
                      {category.cta}
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Products */}
      <section className="section popular-section">
        <div className="container">
          <h2 className="section-title">Popular Products</h2>
          <p className="section-subtitle">
            Best-selling envelope solutions
          </p>
          
          <div className="popular-grid">
            {popularProducts.map((product) => (
              <div key={product.id} className="product-card">
                <div className="product-image">
                  <img src={product.image} alt={product.name} />
                </div>
                <div className="product-content">
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                  
                  <div className="product-specs">
                    <div className="spec">
                      <span className="spec-label">Price:</span>
                      <span className="spec-value">{product.price}</span>
                    </div>
                    <div className="spec">
                      <span className="spec-label">Minimum Order:</span>
                      <span className="spec-value">{product.minOrder}</span>
                    </div>
                  </div>
                  
                  <div className="product-actions">
                    <Link to={`/product/${product.id}`} className="btn btn-secondary">
                      View Details
                    </Link>
                    <button 
                      className="btn btn-primary"
                      onClick={() => openQuoteModal(product.name)}
                    >
                      Request Quote
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to Order */}
      <section className="section order-process-section">
        <div className="container">
          <h2 className="section-title">How to Order</h2>
          <div className="process-steps">
            <div className="process-step">
              <div className="step-number">1</div>
              <h3>Select Product</h3>
              <p>Choose from our catalog or request customization</p>
            </div>
            <div className="process-step">
              <div className="step-number">2</div>
              <h3>Get Quote</h3>
              <p>Receive a detailed quote within 24 hours</p>
            </div>
            <div className="process-step">
              <div className="step-number">3</div>
              <h3>Approve Proof</h3>
              <p>Review and approve the digital proof</p>
            </div>
            <div className="process-step">
              <div className="step-number">4</div>
              <h3>Production</h3>
              <p>We manufacture with quality control</p>
            </div>
            <div className="process-step">
              <div className="step-number">5</div>
              <h3>Delivery</h3>
              <p>Receive your order on time</p>
            </div>
          </div>
          
          <div className="process-cta">
            <button 
              className="btn btn-primary btn-large"
              onClick={() => openQuoteModal()}
            >
              Start Your Order
            </button>
            <Link to="/contact" className="btn btn-secondary">
              Contact Sales
            </Link>
          </div>
        </div>
      </section>

      {/* Bulk Order Section */}
      <section className="bulk-order-section">
        <div className="container">
          <div className="bulk-order-content">
            <div className="bulk-order-text">
              <h2>Bulk Order Discounts Available</h2>
              <p>
                Order 10,000+ envelopes and get special pricing. 
                Contact us for enterprise pricing and long-term partnership opportunities.
              </p>
              <div className="bulk-features">
                <div className="bulk-feature">
                  <span>🎯</span>
                  <span>Volume Discounts</span>
                </div>
                <div className="bulk-feature">
                  <span>🚚</span>
                  <span>Free Shipping</span>
                </div>
                <div className="bulk-feature">
                  <span>💎</span>
                  <span>Priority Production</span>
                </div>
              </div>
            </div>
            <div className="bulk-order-action">
              <button 
                className="btn btn-primary btn-large"
                onClick={() => openQuoteModal('Bulk Order')}
              >
                Request Bulk Quote
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;