// pages/About.tsx
import React from 'react';
import './About.css';

const About: React.FC = () => {
  const milestones = [
    { year: '1995', event: 'Company founded as small printing shop' },
    { year: '2002', event: 'Expanded into envelope manufacturing' },
    { year: '2008', event: 'Moved to current 10,000 sq ft facility' },
    { year: '2015', event: 'ISO 9001 Quality Certification achieved' },
    { year: '2020', event: 'Installed state-of-the-art digital printing line' },
    { year: '2023', event: 'Reached 500,000+ envelopes monthly capacity' }
  ];

  const values = [
    {
      icon: '🏆',
      title: 'Quality Excellence',
      description: 'Every envelope undergoes rigorous quality checks to ensure perfection'
    },
    {
      icon: '🤝',
      title: 'Customer Partnership',
      description: 'We work closely with clients to understand and meet their specific needs'
    },
    {
      icon: '🌱',
      title: 'Sustainability',
      description: 'Committed to eco-friendly materials and responsible manufacturing'
    },
    {
      icon: '💡',
      title: 'Innovation',
      description: 'Continuously investing in new technologies and processes'
    },
    {
      icon: '⚡',
      title: 'Reliability',
      description: 'Consistent quality and on-time delivery, every time'
    },
    {
      icon: '👥',
      title: 'Teamwork',
      description: 'Our skilled team works together to deliver exceptional results'
    }
  ];

  const teamMembers = [
    {
      name: 'John Smith',
      position: 'Founder & CEO',
      experience: '28 years in printing',
      bio: 'Started the company with a vision for quality envelope manufacturing'
    },
    {
      name: 'Sarah Johnson',
      position: 'Production Manager',
      experience: '15 years experience',
      bio: 'Oversees all manufacturing operations and quality control'
    },
    {
      name: 'Mike Chen',
      position: 'Sales Director',
      experience: '12 years in sales',
      bio: 'Leads our sales team and customer relationships'
    },
    {
      name: 'Emma Rodriguez',
      position: 'Quality Control Head',
      experience: '10 years in QC',
      bio: 'Ensures every envelope meets our high standards'
    }
  ];

  const certifications = [
    'ISO 9001:2015 Quality Management',
    'FSC Certified (Sustainable Materials)',
    'SA8000 Social Accountability',
    'Environmental Management System',
    'Occupational Health & Safety'
  ];

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="page-hero">
        <div className="container">
          <h1>About EnvFactory</h1>
          <p className="hero-subtitle">
            Leading envelope manufacturer with over 25 years of excellence in quality printing and production
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="section story-section">
        <div className="container">
          <div className="story-content">
            <div className="story-text">
              <h2>Our Story</h2>
              <p>
                Founded in 1995 as a small printing shop, EnvFactory has grown into a leading 
                envelope manufacturing company serving businesses across the region. What started 
                with a single printing press and a commitment to quality has evolved into a 
                state-of-the-art manufacturing facility producing over 500,000 envelopes monthly.
              </p>
              <p>
                Our journey has been driven by a passion for perfection and a dedication to 
                customer satisfaction. We've continuously invested in advanced machinery and 
                trained our team to become envelope manufacturing specialists.
              </p>
              <p>
                Today, we combine traditional craftsmanship with modern technology to deliver 
                envelopes that meet the highest standards of quality, durability, and aesthetics.
              </p>
            </div>
            <div className="story-image">
              <div className="founder-quote">
                <blockquote>
                  "Quality is not an act, it is a habit. Every envelope we produce carries our reputation."
                </blockquote>
                <div className="founder-info">
                  <strong>John Smith</strong>
                  <span>Founder & CEO</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="section milestones-section">
        <div className="container">
          <h2 className="section-title">Our Journey</h2>
          <div className="timeline">
            {milestones.map((milestone, index) => (
              <div key={index} className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}>
                <div className="timeline-content">
                  <div className="timeline-year">{milestone.year}</div>
                  <div className="timeline-event">{milestone.event}</div>
                </div>
                <div className="timeline-dot"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="section values-section">
        <div className="container">
          <div className="mission-content">
            <div className="mission-text">
              <h2>Our Mission</h2>
              <p className="mission-statement">
                To provide businesses with premium quality envelopes that enhance their 
                professional image while delivering exceptional value, reliability, and 
                customer service through innovative manufacturing solutions.
              </p>
            </div>
            <div className="mission-image">
              {/* Placeholder for mission-related image */}
              <div className="mission-visual">
                <div className="visual-item">Quality</div>
                <div className="visual-item">Innovation</div>
                <div className="visual-item">Service</div>
              </div>
            </div>
          </div>

          <div className="values-grid">
            <h2 className="section-title">Our Core Values</h2>
            <div className="values-list">
              {values.map((value, index) => (
                <div key={index} className="value-card">
                  <div className="value-icon">{value.icon}</div>
                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Factory & Capacity */}
      <section className="section factory-section">
        <div className="container">
          <h2 className="section-title">Our Factory & Capabilities</h2>
          
          <div className="capabilities-grid">
            <div className="capability-card">
              <div className="capability-icon">🏭</div>
              <div className="capability-content">
                <h3>Modern Facility</h3>
                <p>10,000 sq ft manufacturing space with climate control</p>
              </div>
            </div>
            
            <div className="capability-card">
              <div className="capability-icon">🖨️</div>
              <div className="capability-content">
                <h3>Advanced Machinery</h3>
                <p>State-of-the-art offset and digital printing equipment</p>
              </div>
            </div>
            
            <div className="capability-card">
              <div className="capability-icon">📦</div>
              <div className="capability-content">
                <h3>Production Capacity</h3>
                <p>500,000+ envelopes monthly with 24/7 capability</p>
              </div>
            </div>
            
            <div className="capability-card">
              <div className="capability-icon">👨‍🔬</div>
              <div className="capability-content">
                <h3>Quality Lab</h3>
                <p>In-house testing for paper quality, print durability, and more</p>
              </div>
            </div>
          </div>

          <div className="machinery-showcase">
            <h3>Our Equipment Includes:</h3>
            <div className="machinery-list">
              <div className="machine-item">High-speed envelope machines</div>
              <div className="machine-item">6-color offset printing presses</div>
              <div className="machine-item">Digital printing for short runs</div>
              <div className="machine-item">Foil stamping and embossing</div>
              <div className="machine-item">Automatic cutting and folding</div>
              <div className="machine-item">Quality inspection systems</div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section team-section">
        <div className="container">
          <h2 className="section-title">Meet Our Leadership Team</h2>
          <div className="team-grid">
            {teamMembers.map((member, index) => (
              <div key={index} className="team-card">
                <div className="team-avatar">
                  <div className="avatar-placeholder">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </div>
                </div>
                <div className="team-info">
                  <h3>{member.name}</h3>
                  <p className="team-position">{member.position}</p>
                  <p className="team-experience">{member.experience}</p>
                  <p className="team-bio">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="section certifications-section">
        <div className="container">
          <h2 className="section-title">Certifications & Standards</h2>
          <p className="section-subtitle">
            We maintain the highest industry standards and certifications
          </p>
          
          <div className="certifications-grid">
            {certifications.map((cert, index) => (
              <div key={index} className="certification-card">
                <div className="cert-icon">✅</div>
                <div className="cert-text">{cert}</div>
              </div>
            ))}
          </div>
          
          <div className="quality-commitment">
            <h3>Our Quality Commitment</h3>
            <p>
              Every envelope undergoes multiple quality checks throughout the manufacturing process. 
              From raw material inspection to final packaging, we ensure consistent excellence. 
              Our quality control team uses advanced testing equipment to verify dimensions, 
              print quality, paper strength, and sealing effectiveness.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Partner with Confidence</h2>
            <p>Join thousands of satisfied businesses who trust us with their envelope needs</p>
            <div className="cta-stats">
              <div className="stat">
                <div className="stat-number">25+</div>
                <div className="stat-label">Years Experience</div>
              </div>
              <div className="stat">
                <div className="stat-number">500K+</div>
                <div className="stat-label">Envelopes Monthly</div>
              </div>
              <div className="stat">
                <div className="stat-number">1000+</div>
                <div className="stat-label">Satisfied Clients</div>
              </div>
              <div className="stat">
                <div className="stat-number">99.8%</div>
                <div className="stat-label">On-Time Delivery</div>
              </div>
            </div>
            <div className="cta-buttons">
              <a href="/contact" className="btn btn-primary btn-large">
                Contact Us
              </a>
              <a href="/products" className="btn btn-secondary">
                View Our Products
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;