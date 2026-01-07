// server.js (Node.js/Express backend)
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// File upload configuration
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/')
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname)
  }
});

const upload = multer({ 
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg', 'application/pdf', 'application/illustrator', 'application/postscript'];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only JPG, PNG, PDF, AI, EPS are allowed.'));
    }
  }
});

// Email transporter configuration
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT,
  secure: true,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

// Routes

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Submit quote request
app.post('/api/quote', upload.single('file'), async (req, res) => {
  try {
    const {
      fullName,
      phone,
      email,
      product,
      quantity,
      customBranding,
      message
    } = req.body;

    const file = req.file;

    // Validate required fields
    if (!fullName || !phone) {
      return res.status(400).json({ error: 'Full name and phone are required' });
    }

    // Prepare email content
    const mailOptions = {
      from: process.env.SMTP_FROM,
      to: process.env.FACTORY_EMAIL,
      subject: `New Quote Request: ${product || 'General Inquiry'}`,
      html: `
        <h2>New Quote Request</h2>
        <p><strong>Name:</strong> ${fullName}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Email:</strong> ${email || 'Not provided'}</p>
        <p><strong>Product:</strong> ${product || 'Not specified'}</p>
        <p><strong>Quantity:</strong> ${quantity || 'Not specified'}</p>
        <p><strong>Custom Branding:</strong> ${customBranding || 'No'}</p>
        <p><strong>Message:</strong> ${message || 'No message'}</p>
        <p><strong>Submitted:</strong> ${new Date().toLocaleString()}</p>
      `,
      attachments: file ? [{
        filename: file.originalname,
        path: file.path
      }] : []
    };

    // Send email
    await transporter.sendMail(mailOptions);

    // Also send confirmation to customer if email provided
    if (email) {
      const customerMail = {
        from: process.env.SMTP_FROM,
        to: email,
        subject: 'Thank you for your quote request - EnvFactory',
        html: `
          <h2>Thank you for your quote request!</h2>
          <p>Dear ${fullName},</p>
          <p>We have received your quote request for <strong>${product || 'envelopes'}</strong> and will get back to you within 24 hours.</p>
          <p><strong>Your request details:</strong></p>
          <ul>
            <li>Product: ${product || 'Not specified'}</li>
            <li>Quantity: ${quantity || 'Not specified'}</li>
            <li>Custom Branding: ${customBranding || 'No'}</li>
          </ul>
          <p>For immediate assistance, you can contact us:</p>
          <ul>
            <li>Phone: +1 (555) 123-4567</li>
            <li>WhatsApp: +1 (555) 987-6543</li>
            <li>Email: info@envfactory.com</li>
          </ul>
          <p>Best regards,<br>The EnvFactory Team</p>
        `
      };

      transporter.sendMail(customerMail).catch(console.error);
    }

    res.json({ 
      success: true, 
      message: 'Quote request submitted successfully',
      whatsappUrl: `https://wa.me/${process.env.WHATSAPP_NUMBER}?text=${encodeURIComponent(`New quote request from ${fullName} for ${product}. Phone: ${phone}`)}`
    });

  } catch (error) {
    console.error('Error submitting quote:', error);
    res.status(500).json({ error: 'Failed to submit quote request' });
  }
});

// Submit contact form
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    if (!name || !phone || !message) {
      return res.status(400).json({ error: 'Name, phone, and message are required' });
    }

    const mailOptions = {
      from: process.env.SMTP_FROM,
      to: process.env.CONTACT_EMAIL,
      subject: `Contact Form: ${subject || 'General Inquiry'}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email || 'Not provided'}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Subject:</strong> ${subject || 'Not specified'}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
        <p><strong>Submitted:</strong> ${new Date().toLocaleString()}</p>
      `
    };

    await transporter.sendMail(mailOptions);

    // Send confirmation to customer
    if (email) {
      const customerMail = {
        from: process.env.SMTP_FROM,
        to: email,
        subject: 'Thank you for contacting EnvFactory',
        html: `
          <h2>Message Received</h2>
          <p>Dear ${name},</p>
          <p>Thank you for contacting EnvFactory. We have received your message and will respond within 24 hours.</p>
          <p><strong>Your message:</strong></p>
          <p>${message}</p>
          <p>For immediate assistance, please call +1 (555) 123-4567</p>
          <p>Best regards,<br>The EnvFactory Team</p>
        `
      };

      transporter.sendMail(customerMail).catch(console.error);
    }

    res.json({ success: true, message: 'Contact form submitted successfully' });

  } catch (error) {
    console.error('Error submitting contact form:', error);
    res.status(500).json({ error: 'Failed to submit contact form' });
  }
});

// Request sample
app.post('/api/sample', upload.single('file'), async (req, res) => {
  try {
    const { name, email, phone, company, product, address } = req.body;
    const file = req.file;

    if (!name || !phone || !address) {
      return res.status(400).json({ error: 'Name, phone, and address are required' });
    }

    const mailOptions = {
      from: process.env.SMTP_FROM,
      to: process.env.SAMPLES_EMAIL,
      subject: `Sample Request: ${product || 'Envelope Samples'}`,
      html: `
        <h2>New Sample Request</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Company:</strong> ${company || 'Not provided'}</p>
        <p><strong>Email:</strong> ${email || 'Not provided'}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Product:</strong> ${product || 'General samples'}</p>
        <p><strong>Shipping Address:</strong></p>
        <p>${address}</p>
        <p><strong>Submitted:</strong> ${new Date().toLocaleString()}</p>
      `,
      attachments: file ? [{
        filename: file.originalname,
        path: file.path
      }] : []
    };

    await transporter.sendMail(mailOptions);

    res.json({ success: true, message: 'Sample request submitted successfully' });

  } catch (error) {
    console.error('Error submitting sample request:', error);
    res.status(500).json({ error: 'Failed to submit sample request' });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    return res.status(400).json({ error: 'File upload error: ' + err.message });
  } else if (err) {
    return res.status(400).json({ error: err.message });
  }
  next();
});

// Create uploads directory if it doesn't exist
const fs = require('fs');
if (!fs.existsSync('uploads')) {
  fs.mkdirSync('uploads');
}

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;