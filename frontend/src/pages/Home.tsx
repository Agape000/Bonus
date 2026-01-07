// pages/Home.tsx
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ImageSlider from '../components/ImageSlider';
import './Home.css';

interface HomeProps {
  openQuoteModal: (product?: string) => void;
}

const Home: React.FC<HomeProps> = ({ openQuoteModal }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const features = [
    {
      icon: '🏭',
      title: 'Large Production Capacity',
      description: 'State-of-the-art machinery producing 500,000+ envelopes monthly'
    },
    {
      icon: '⭐',
      title: 'Premium Quality',
      description: 'ISO-certified quality control with premium materials'
    },
    {
      icon: '📍',
      title: 'Local Manufacturing',
      description: 'Fast delivery and local support across the region'
    },
    {
      icon: '🎨',
      title: 'Custom Solutions',
      description: 'Full customization from size to full-color branding'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      company: 'Corporate Supplies Inc.',
      text: 'Their custom branded envelopes elevated our corporate communications. Excellent quality and service!',
      rating: 5
    },
    {
      name: 'Mike Chen',
      company: 'Marketing Pro Agency',
      text: 'Fast turnaround and perfect printing quality. Our clients love their custom envelopes.',
      rating: 5
    },
    {
      name: 'Emma Rodriguez',
      company: 'EcoPack Solutions',
      text: 'Sustainable materials and professional results. Highly recommend for bulk orders.',
      rating: 5
    }
  ];

  const productCategories = [
    {
      title: 'Customized Envelopes',
      description: 'Brand your envelopes with logos, colors, and unique sizes',
      image: 'https://images.unsplash.com/photo-1596524430615-b46475ddff6e?w=400&h=300&fit=crop',
      link: '/customized-envelopes'
    },
    {
      title: 'Ready-Made Envelopes',
      description: 'Standard sizes and styles ready for immediate order',
      image: 'https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w-400&h=300&fit=crop',
      link: '/ready-made-envelopes'
    }
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1>Premium Envelope Manufacturing</h1>
            <p className="hero-subtitle">
              Custom & ready-made envelopes for businesses of all sizes.<br />
              High-quality printing, fast turnaround, competitive pricing.
            </p>
            <div className="hero-buttons">
              <button 
                className="btn btn-primary"
                onClick={() => openQuoteModal('Custom Envelopes')}
              >
                Request Custom Envelopes
              </button>
              <Link to="/ready-made-envelopes" className="btn btn-secondary">
                View Ready-Made Envelopes
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Our Products</h2>
          <div className="category-grid">
            {productCategories.map((category, index) => (
              <div key={index} className="category-card">
                <img src={category.image} alt={category.title} />
                <div className="category-content">
                  <h3>{category.title}</h3>
                  <p>{category.description}</p>
                  <Link to={category.link} className="btn btn-primary">
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Branding Highlight */}
      <section className="branding-section">
        <div className="container">
          <div className="branding-content">
            <div className="branding-text">
              <h2>Make Your Mark with Custom Branding</h2>
              <p>
                Transform ordinary envelopes into powerful marketing tools. 
                Print your logo, company colors, and contact information directly 
                on premium quality envelopes.
              </p>
              <button 
                className="btn btn-primary"
                onClick={() => openQuoteModal('Custom Branding')}
              >
                Get Custom Branding Quote
              </button>
            </div>
            <div className="branding-image">
              {/* Placeholder for branding examples */}
              <div className="branding-examples">
                <div className="example">Logo Printed</div>
                <div className="example">Company Colors</div>
                <div className="example">Custom Sizes</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Image Slider */}
      <section className="section slider-section">
        <div className="container">
          <h2 className="section-title">Our Work</h2>
          <ImageSlider />
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section features-section">
        <div className="container">
          <h2 className="section-title">Why Choose Our Factory</h2>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="section testimonials-section">
        <div className="container">
          <h2 className="section-title">What Our Clients Say</h2>
          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-card">
                <div className="testimonial-rating">
                  {'★'.repeat(testimonial.rating)}
                </div>
                <p className="testimonial-text">"{testimonial.text}"</p>
                <div className="testimonial-author">
                  <strong>{testimonial.name}</strong>
                  <span>{testimonial.company}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;