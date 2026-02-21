import React, { useState } from 'react';
import './ContactUs.css';
import { 
  FaMapMarkerAlt, 
  FaPhoneAlt, 
  FaEnvelope, 
  FaClock, 
  FaWhatsapp,
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaPaperPlane
} from 'react-icons/fa';

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="contact-us-page">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="hero-overlay">
          <div className="hero-content">
            <h1>Get in Touch</h1>
            <p>We're here to help with all your sports equipment needs</p>
          </div>
        </div>
      </section>

      <div className="container">
        {/* Contact Information */}
        <section className="contact-info-section">
          <h2>Contact Information</h2>
          <div className="contact-info-grid">
            <div className="info-card">
              <div className="info-icon">
                <FaMapMarkerAlt />
              </div>
              <h3>Visit Our Store</h3>
              <p className="address">
                Nehru Stadium,<br />
                SH 50, PWD Colony,<br />
                Laheriasarai, Darbhanga,<br />
                Bihar 846001, India
              </p>
              <a 
                href="https://maps.google.com/?q=SH+50+PWD+Colony+Laheriasarai+Darbhanga+Bihar+846001"
                target="_blank"
                rel="noopener noreferrer"
                className="map-link"
              >
                View on Google Maps →
              </a>
            </div>

            <div className="info-card">
              <div className="info-icon">
                <FaPhoneAlt />
              </div>
              <h3>Call Us</h3>
              <p className="phone">+91 98523 80932</p>
              <p className="whatsapp">
                <FaWhatsapp /> WhatsApp: +91 98523 80932
              </p>
              <p className="timing">Available 9 AM - 8 PM, 7 days a week</p>
            </div>

            <div className="info-card">
              <div className="info-icon">
                <FaEnvelope />
              </div>
              <h3>Email Us</h3>
              <p className="email">Sinhasportshub@gmail.com</p>
              {/* <p className="email">sales@sportshub.com</p> */}
              <p className="timing">Response within 24 hours</p>
            </div>

            <div className="info-card">
              <div className="info-icon">
                <FaClock />
              </div>
              <h3>Store Hours</h3>
              <div className="hours">
                <p><strong>Monday - Friday:</strong> 9:00 AM - 8:00 PM</p>
                <p><strong>Saturday - Sunday:</strong> 9:00 AM - 9:00 PM</p>
                <p><strong>Public Holidays:</strong> 10:00 AM - 6:00 PM</p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Form & Map */}
        <div className="contact-main">
          {/* Contact Form */}
          <section className="contact-form-section">
            <h2>Send us a Message</h2>
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your full name"
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="subject">Subject *</label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select a subject</option>
                    <option value="product-inquiry">Product Inquiry</option>
                    <option value="order-issue">Order Issue</option>
                    <option value="return-exchange">Return & Exchange</option>
                    <option value="bulk-order">Bulk Order</option>
                    <option value="feedback">Feedback</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  placeholder="Please describe your inquiry in detail..."
                />
              </div>

              <button type="submit" className="submit-btn">
                <FaPaperPlane /> Send Message
              </button>
            </form>
          </section>

          {/* Map Section */}
          <section className="map-section">
            <h2>Find Us Here</h2>
            <div className="map-container">
              <iframe
                title="Sports Hub Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3585.690137162273!2d85.89912317538364!3d26.036204777205705!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed57e2c0b1c2b5%3A0x1d8b4eefcf1a9d9c!2sLaheriasarai%2C%20Darbhanga%2C%20Bihar%20846001!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="450"
                style={{ border: 0, borderRadius: '8px' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
              
              <div className="map-directions">
                <h4>Getting Here</h4>
                <ul>
                  <li>📍 Located near PWD Colony Nehru Stadium on SH 50</li>
                  <li>🚗 Ample parking available</li>
                  <li>🚌 Well-connected by public transport</li>
                  <li>🚶‍♂️ 5-minute walk from Laheriasarai main market</li>
                </ul>
              </div>
            </div>
          </section>
        </div>

        {/* FAQ Section */}
        <section className="faq-section">
          <h2>Frequently Asked Questions</h2>
          <div className="faq-grid">
            <div className="faq-item">
              <h3>What are your delivery options?</h3>
              <p>We offer standard (5-7 days) and express (2-3 days) delivery across India. Free shipping on orders above ₹999.</p>
            </div>
            
            <div className="faq-item">
              <h3>Do you offer product demos?</h3>
              <p>Yes, you can try most products at our store. For equipment demos, please call in advance to schedule an appointment.</p>
            </div>
            
            <div className="faq-item">
              <h3>What is your return policy?</h3>
              <p>We offer a 30-day return policy for unused items in original packaging. Some items may have specific return conditions.</p>
            </div>
            
            <div className="faq-item">
              <h3>Do you offer bulk discounts?</h3>
              <p>Yes, we offer special pricing for schools, colleges, sports clubs, and corporate orders. Contact our sales team for quotes.</p>
            </div>
          </div>
        </section>

        {/* Social Media */}
        <section className="social-media-section">
          <h2>Follow Us</h2>
          <div className="social-links">
            <a 
              href="https://facebook.com/sportshub" 
              target="_blank" 
              rel="noopener noreferrer"
              className="social-link facebook"
            >
              <FaFacebook /> Facebook
            </a>
            
            <a 
              href="https://instagram.com/sportshub" 
              target="_blank" 
              rel="noopener noreferrer"
              className="social-link instagram"
            >
              <FaInstagram /> Instagram
            </a>
            
            <a 
              href="https://twitter.com/sportshub" 
              target="_blank" 
              rel="noopener noreferrer"
              className="social-link twitter"
            >
              <FaTwitter /> Twitter
            </a>
            
            <a 
              href="https://wa.me/919876543210" 
              target="_blank" 
              rel="noopener noreferrer"
              className="social-link whatsapp"
            >
              <FaWhatsapp /> WhatsApp
            </a>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ContactUs;