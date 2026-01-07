// pages/ProductDetail.tsx
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import './ProductDetail.css';

interface ProductDetailProps {
  openQuoteModal: (product?: string) => void;
}

interface Product {
  id: string;
  name: string;
  category: 'custom' | 'ready-made' | 'window' | 'padded' | 'eco-friendly' | 'specialty';
  description: string;
  detailedDescription: string;
  features: string[];
  specifications: { label: string; value: string }[];
  minOrder: string;
  priceRange: string;
  images: string[];
  isCustomizable: boolean;
  customOptions?: string[];
}

const ProductDetail: React.FC<ProductDetailProps> = ({ openQuoteModal }) => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In real app, fetch product data from API based on id
    const mockProducts: Product[] = [
      {
        id: 'c4-business',
        name: 'C4 Business Envelopes',
        category: 'ready-made',
        description: 'Standard C4 size envelopes for A4 documents',
        detailedDescription: 'Professional C4 business envelopes made from premium 90gsm white paper. Perfect for sending A4 documents without folding. Features gummed seal for secure closure. Available in various paper weights and colors upon request.',
        features: [
          'Ideal for legal documents and reports',
          'Gummed seal for secure closure',
          'Premium 90gsm white paper',
          'Crisp, professional appearance',
          'Available in bulk quantities'
        ],
        specifications: [
          { label: 'Size', value: '229 x 324 mm' },
          { label: 'Paper Weight', value: '90gsm' },
          { label: 'Paper Type', value: 'White Wove' },
          { label: 'Seal Type', value: 'Gummed' },
          { label: 'Color', value: 'White' },
          { label: 'Quantity per Carton', value: '500 pieces' }
        ],
        minOrder: '1,000 pieces',
        priceRange: '$0.15 - $0.25 each',
        images: [
          'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=800&h=600&fit=crop',
          'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&h=600&fit=crop',
          'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&h=600&fit=crop'
        ],
        isCustomizable: true,
        customOptions: ['Logo printing', 'Custom colors', 'Special sizes', 'Security features']
      },
      {
        id: 'custom-logo',
        name: 'Custom Logo Envelopes',
        category: 'custom',
        description: 'Envelopes with your logo and branding',
        detailedDescription: 'Transform your envelopes into powerful brand ambassadors with full-color logo printing. We offer various printing methods including offset, digital, and foil stamping. Perfect for corporate communications, marketing materials, and professional correspondence.',
        features: [
          'Enhance brand recognition',
          'Professional first impression',
          'Various printing methods available',
          'Pantone color matching',
          'Multiple paper options'
        ],
        specifications: [
          { label: 'Printing Method', value: 'Offset/Digital/Foil' },
          { label: 'Color Options', value: 'Full-color or spot colors' },
          { label: 'Minimum Print Area', value: 'None' },
          { label: 'Paper Options', value: '80-120gsm, various finishes' },
          { label: 'Proofing', value: 'Digital proof included' },
          { label: 'Setup Time', value: '3-5 business days' }
        ],
        minOrder: '5,000 pieces',
        priceRange: 'Custom quote based on requirements',
        images: [
          'https://images.unsplash.com/photo-1596524430615-b46475ddff6e?w=800&h=600&fit=crop',
          'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&h=600&fit=crop',
          'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&h=600&fit=crop'
        ],
        isCustomizable: true,
        customOptions: ['Logo position', 'Color matching', 'Special finishes', 'Security printing']
      }
    ];

    const foundProduct = mockProducts.find(p => p.id === id) || mockProducts[0];
    setProduct(foundProduct);
    setLoading(false);
  }, [id]);

  if (loading) {
    return (
      <div className="product-detail loading">
        <div className="container">
          <div className="loading-spinner"></div>
          <p>Loading product details...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="product-detail not-found">
        <div className="container">
          <h1>Product Not Found</h1>
          <p>The requested product could not be found.</p>
          <Link to="/products" className="btn btn-primary">
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  const handleWhatsAppInquiry = () => {
    const message = `I'm interested in ${product.name}. Please provide more information and pricing.`;
    window.open(`https://wa.me/1234567890?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="product-detail">
      {/* Breadcrumb */}
      <section className="breadcrumb">
        <div className="container">
          <nav>
            <Link to="/">Home</Link> ›
            <Link to="/products">Products</Link> ›
            <span>{product.name}</span>
          </nav>
        </div>
      </section>

      {/* Product Header */}
      <section className="product-header">
        <div className="container">
          <div className="product-header-content">
            <div className="product-badge">
              <span className={`badge ${product.category}`}>
                {product.category === 'custom' ? 'Customizable' : 'Ready-Made'}
              </span>
              {product.isCustomizable && (
                <span className="badge customizable">Custom Branding Available</span>
              )}
            </div>
            <h1>{product.name}</h1>
            <p className="product-description">{product.description}</p>
          </div>
        </div>
      </section>

      <section className="section product-content-section">
        <div className="container">
          <div className="product-content">
            {/* Image Gallery */}
            <div className="product-gallery">
              <div className="main-image">
                <img src={product.images[selectedImage]} alt={product.name} />
              </div>
              <div className="thumbnail-grid">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    className={`thumbnail ${index === selectedImage ? 'active' : ''}`}
                    onClick={() => setSelectedImage(index)}
                  >
                    <img src={image} alt={`${product.name} view ${index + 1}`} />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="product-info">
              <div className="product-overview">
                <h2>Product Overview</h2>
                <p>{product.detailedDescription}</p>
              </div>

              <div className="product-features">
                <h3>Key Features</h3>
                <ul>
                  {product.features.map((feature, index) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>
              </div>

              <div className="product-specs">
                <h3>Specifications</h3>
                <div className="specs-grid">
                  {product.specifications.map((spec, index) => (
                    <div key={index} className="spec-item">
                      <span className="spec-label">{spec.label}:</span>
                      <span className="spec-value">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {product.customOptions && (
                <div className="custom-options">
                  <h3>Customization Options</h3>
                  <div className="options-grid">
                    {product.customOptions.map((option, index) => (
                      <div key={index} className="option-item">
                        <span className="option-check">✓</span>
                        <span>{option}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="product-pricing">
                <div className="pricing-info">
                  <div className="pricing-item">
                    <span className="label">Minimum Order:</span>
                    <span className="value">{product.minOrder}</span>
                  </div>
                  <div className="pricing-item">
                    <span className="label">Price Range:</span>
                    <span className="value price">{product.priceRange}</span>
                  </div>
                  <div className="pricing-note">
                    * Prices vary based on quantity, paper type, and customization
                  </div>
                </div>
              </div>

              <div className="product-actions">
                <button 
                  className="btn btn-primary"
                  onClick={() => openQuoteModal(product.name)}
                >
                  Request Quote
                </button>
                <button 
                  className="btn btn-whatsapp"
                  onClick={handleWhatsAppInquiry}
                >
                  📱 WhatsApp Inquiry
                </button>
                <button 
                  className="btn btn-secondary"
                  onClick={() => openQuoteModal('Sample Request')}
                >
                  Request Sample
                </button>
              </div>

              <div className="product-meta">
                <div className="meta-item">
                  <span className="meta-icon">🚚</span>
                  <span>Production: 5-10 business days</span>
                </div>
                <div className="meta-item">
                  <span className="meta-icon">📦</span>
                  <span>Free samples available</span>
                </div>
                <div className="meta-item">
                  <span className="meta-icon">🎨</span>
                  <span>Design assistance included</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="section related-products">
        <div className="container">
          <h2 className="section-title">Related Products</h2>
          <div className="related-grid">
            <div className="related-card">
              <h3>Need Custom Branding?</h3>
              <p>Add your logo and company colors to any envelope</p>
              <Link to="/customized-envelopes" className="btn btn-secondary">
                Learn More
              </Link>
            </div>
            <div className="related-card">
              <h3>Bulk Order Discounts</h3>
              <p>Special pricing for orders over 10,000 pieces</p>
              <button 
                className="btn btn-secondary"
                onClick={() => openQuoteModal('Bulk Order Inquiry')}
              >
                Get Bulk Quote
              </button>
            </div>
            <div className="related-card">
              <h3>Similar Products</h3>
              <p>Explore our full range of envelope solutions</p>
              <Link to="/products" className="btn btn-secondary">
                View All Products
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section product-faq">
        <div className="container">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <div className="faq-grid">
            <div className="faq-item">
              <h3>Can I order a sample before bulk order?</h3>
              <p>Yes, we provide free samples of our standard products. For custom designs, we provide digital proofs and can produce sample envelopes for approval.</p>
            </div>
            <div className="faq-item">
              <h3>What file formats do you accept for printing?</h3>
              <p>We accept AI, EPS, PDF, PSD, and high-resolution JPG/PNG files. For best results, please provide vector files with outlined fonts.</p>
            </div>
            <div className="faq-item">
              <h3>What is the typical production time?</h3>
              <p>Production time varies: Ready-made envelopes: 3-5 business days. Custom envelopes: 7-10 business days. Bulk orders: 10-15 business days.</p>
            </div>
            <div className="faq-item">
              <h3>Do you offer international shipping?</h3>
              <p>Yes, we ship worldwide. Shipping costs and times vary by destination. Contact us for specific international shipping quotes.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductDetail;