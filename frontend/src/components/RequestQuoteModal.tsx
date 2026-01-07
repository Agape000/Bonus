// components/RequestQuoteModal.tsx - Updated with proper className usage
import React, { useState } from 'react';
import './RequestQuoteModal.css';

interface RequestQuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultProduct?: string;
}

const RequestQuoteModal: React.FC<RequestQuoteModalProps> = ({ 
  isOpen, 
  onClose, 
  defaultProduct = '' 
}) => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    product: defaultProduct,
    quantity: '',
    customBranding: 'no',
    message: '',
    file: null as File | null
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData(prev => ({ ...prev, file: e.target.files![0] }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Validate required fields
      if (!formData.fullName || !formData.phone) {
        alert('Please fill in all required fields');
        setLoading(false);
        return;
      }

      // Create form data for file upload
      const submitData = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        if (value !== null && value !== '') {
          if (key === 'file' && value) {
            submitData.append(key, value as File);
          } else {
            submitData.append(key, value as string);
          }
        }
      });

      // Send to backend
      const response = await fetch('/api/quote', {
        method: 'POST',
        body: submitData
      });

      if (response.ok) {
        setSuccess(true);
        // Auto-close after 3 seconds
        setTimeout(() => {
          setSuccess(false);
          setFormData({
            fullName: '',
            phone: '',
            email: '',
            product: defaultProduct,
            quantity: '',
            customBranding: 'no',
            message: '',
            file: null
          });
          onClose();
        }, 3000);
      } else {
        throw new Error('Failed to submit form');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Failed to submit request. Please try again or contact us directly.');
    } finally {
      setLoading(false);
    }
  };

  const removeFile = () => {
    setFormData(prev => ({ ...prev, file: null }));
  };

  const handleWhatsAppRedirect = () => {
    const whatsappMessage = `New Quote Request:%0A%0A` +
      `Name: ${formData.fullName}%0A` +
      `Phone: ${formData.phone}%0A` +
      `Product: ${formData.product || 'Not specified'}%0A` +
      `Quantity: ${formData.quantity}%0A` +
      `Custom Branding: ${formData.customBranding}%0A` +
      `Message: ${formData.message || 'No message'}`;

    window.open(`https://wa.me/1234567890?text=${whatsappMessage}`, '_blank');
  };

  if (!isOpen) return null;

  if (success) {
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content" onClick={e => e.stopPropagation()}>
          <div className="success-message">
            <div className="success-icon">✓</div>
            <h3>Quote Request Submitted!</h3>
            <p>
              Thank you for your request. We'll contact you within 24 hours 
              with a detailed quote. For immediate assistance, you can reach us on WhatsApp.
            </p>
            <button 
              className="whatsapp-redirect"
              onClick={handleWhatsAppRedirect}
            >
              📱 Chat on WhatsApp Now
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Request a Quote</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        <form onSubmit={handleSubmit} className="quote-form">
          <div className="form-group">
            <label htmlFor="fullName">Full Name</label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
              placeholder="Enter your full name"
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone Number</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              placeholder="Enter your phone number"
            />
          </div>

          <div className="form-group">
            <label htmlFor="email" className="optional">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email (optional)"
            />
          </div>

          <div className="form-group">
            <label htmlFor="product">Product Interested In</label>
            <select
              id="product"
              name="product"
              value={formData.product}
              onChange={handleChange}
            >
              <option value="">Select a product</option>
              <option value="Custom Envelopes">Custom Envelopes</option>
              <option value="Ready-Made Envelopes">Ready-Made Envelopes</option>
              <option value="Window Envelopes">Window Envelopes</option>
              <option value="Padded Envelopes">Padded Envelopes</option>
              <option value="Custom Branding">Custom Branding Service</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="quantity">Estimated Quantity</label>
            <input
              type="text"
              id="quantity"
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
              placeholder="e.g., 1000, 5000, 10000+"
            />
          </div>

          <div className="form-group">
            <label htmlFor="customBranding">Need Custom Branding?</label>
            <select
              id="customBranding"
              name="customBranding"
              value={formData.customBranding}
              onChange={handleChange}
            >
              <option value="no">No, standard envelopes</option>
              <option value="yes">Yes, with logo/design</option>
              <option value="maybe">Not sure, need advice</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="fileUpload" className="optional">Upload Logo/Artwork</label>
            <input
              type="file"
              id="fileUpload"
              name="file"
              onChange={handleFileChange}
              accept=".jpg,.jpeg,.png,.pdf,.ai,.eps"
            />
            <small>Accepted: JPG, PNG, PDF, AI, EPS (Max 10MB)</small>
            
            {formData.file && (
              <div className="file-preview">
                <div className="file-icon">📎</div>
                <div className="file-info">
                  <div className="file-name">{formData.file.name}</div>
                  <div className="file-size">
                    {(formData.file.size / 1024 / 1024).toFixed(2)} MB
                  </div>
                </div>
                <button 
                  type="button" 
                  className="remove-file"
                  onClick={removeFile}
                >
                  ×
                </button>
              </div>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="message" className="optional">Additional Requirements</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={4}
              placeholder="Specify size, paper type, colors, or any special requirements..."
            />
          </div>

          <div className="required-indicator">
            * Required fields
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Submitting...' : 'Submit Request'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RequestQuoteModal;