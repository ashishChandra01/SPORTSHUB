import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaSearch, 
  FaShippingFast, 
  FaExchangeAlt, 
  FaCreditCard,
  FaQuestionCircle,
  FaPhoneAlt,
  FaEnvelope,
  FaWhatsapp,
  FaClock,
  FaBox,
  FaShieldAlt,
  FaUserCheck
} from 'react-icons/fa';
import './HelpCenter.css';

const HelpCenter = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'orders', name: 'Orders & Shipping', icon: <FaShippingFast />, color: '#2874f0' },
    { id: 'returns', name: 'Returns & Refunds', icon: <FaExchangeAlt />, color: '#26a541' },
    { id: 'payments', name: 'Payments', icon: <FaCreditCard />, color: '#ff9f00' },
    { id: 'account', name: 'Account', icon: <FaUserCheck />, color: '#9226c9' },
    { id: 'products', name: 'Products', icon: <FaBox />, color: '#ff6161' },
    { id: 'security', name: 'Security', icon: <FaShieldAlt />, color: '#1a5dc1' },
  ];

  const faqs = {
    orders: [
      {
        question: 'How long does shipping take?',
        answer: 'Standard shipping takes 5-7 business days across India. Express shipping is available for delivery within 2-3 business days for most locations.',
        popular: true
      },
      {
        question: 'How can I track my order?',
        answer: 'Once your order is shipped, you will receive a tracking number via SMS and email. You can track your order in "My Orders" section or using the tracking link provided.',
        popular: true
      },
      {
        question: 'Do you offer international shipping?',
        answer: 'Yes, we ship to over 50 countries worldwide. Shipping costs and delivery times vary by location. International orders may be subject to customs duties.',
        popular: false
      },
      {
        question: 'Can I change my shipping address after ordering?',
        answer: 'You can change your shipping address before the order is shipped. Contact our customer support immediately if you need to update your address.',
        popular: false
      },
    ],
    returns: [
      {
        question: 'What is your return policy?',
        answer: 'We offer a 30-day return policy for unused items in original packaging with all tags attached. Some items like personalized equipment may have different return conditions.',
        popular: true
      },
      {
        question: 'How long do refunds take?',
        answer: 'Refunds are processed within 5-7 business days after we receive and inspect the returned item. The time it takes for the refund to reflect in your account depends on your payment method.',
        popular: true
      },
      {
        question: 'What items cannot be returned?',
        answer: 'Personalized equipment, used items, opened consumables (grips, strings, etc.), and items marked as "non-returnable" cannot be returned unless defective.',
        popular: false
      },
      {
        question: 'Who pays for return shipping?',
        answer: 'We provide free return shipping for defective items or wrong deliveries. For other returns, return shipping charges may apply.',
        popular: false
      },
    ],
    payments: [
      {
        question: 'What payment methods do you accept?',
        answer: 'We accept all major credit/debit cards (Visa, MasterCard, RuPay), UPI (PhonePe, Google Pay, Paytm), Net Banking, Cash on Delivery, and wallet payments.',
        popular: true
      },
      {
        question: 'Is Cash on Delivery available?',
        answer: 'Yes, Cash on Delivery is available for most locations in India. Maximum COD limit is ₹50,000 per order.',
        popular: true
      },
      {
        question: 'Is my payment information secure?',
        answer: 'Yes, we use 256-bit SSL encryption and are PCI DSS compliant. We do not store your complete payment details on our servers.',
        popular: false
      },
      {
        question: 'Why was my payment declined?',
        answer: 'Payment declines can occur due to insufficient funds, incorrect card details, bank restrictions, or security checks. Contact your bank for specific reasons.',
        popular: false
      },
    ],
  };

  const contactOptions = [
    {
      title: 'Call Us',
      icon: <FaPhoneAlt />,
      details: '+91-9852-380-932',
      description: 'Available 9 AM - 8 PM, 7 days a week',
      color: '#2874f0'
    },
    {
      title: 'Email Us',
      icon: <FaEnvelope />,
      details: 'Sinhasportshub@gmail.com',
      description: 'Response within 24 hours',
      color: '#26a541'
    },
    {
      title: 'WhatsApp',
      icon: <FaWhatsapp />,
      details: '+91-9852-380-932',
      description: 'Quick responses 10 AM - 7 PM',
      color: '#25d366'
    },
    {
      title: 'Store Visit',
      icon: <FaClock />,
      details: 'Nehru Stadium, SH 50, PWD Colony, Darbhanga',
      description: 'Monday-Sunday: 9 AM - 9 PM',
      color: '#ff9f00'
    },
  ];

  const filteredFAQs = activeCategory === 'all' 
    ? Object.values(faqs).flat()
    : faqs[activeCategory] || [];

  return (
    <div className="help-center-page">
      <div className="container">
        {/* Hero Section */}
        <section className="help-hero">
          <h1>How can we help you?</h1>
          <p>Find answers to common questions or contact our support team</p>
          
          <div className="search-container1">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search for help topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
            <button className="search-btn">Search</button>
          </div>
        </section>

        {/* Categories */}
        <section className="help-categories">
          <h2>Browse by Category</h2>
          <div className="categories-grid">
            <button
              className={`category-card ${activeCategory === 'all' ? 'active' : ''}`}
              onClick={() => setActiveCategory('all')}
            >
              <div className="category-icon" style={{ background: '#666' }}>
                <FaQuestionCircle />
              </div>
              <h3>All Topics</h3>
            </button>
            
            {categories.map(category => (
              <button
                key={category.id}
                className={`category-card ${activeCategory === category.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(category.id)}
              >
                <div className="category-icon" style={{ background: category.color }}>
                  {category.icon}
                </div>
                <h3>{category.name}</h3>
              </button>
            ))}
          </div>
        </section>

        {/* FAQs */}
        <section className="faq-section">
          <h2>Frequently Asked Questions</h2>
          <div className="faq-list">
            {filteredFAQs.map((faq, index) => (
              <div key={index} className="faq-item">
                <div className="faq-question">
                  <h3>{faq.question}</h3>
                  {faq.popular && <span className="popular-badge">Popular</span>}
                </div>
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Options */}
        <section className="contact-options">
          <h2>Need More Help?</h2>
          <div className="options-grid">
            {contactOptions.map((option, index) => (
              <div key={index} className="option-card">
                <div className="option-icon" style={{ color: option.color }}>
                  {option.icon}
                </div>
                <h3>{option.title}</h3>
                <p className="option-details">{option.details}</p>
                <p className="option-desc">{option.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Quick Links */}
        <section className="quick-links">
          <h2>Quick Links</h2>
          <div className="links-grid">
            <Link to="/track-order" className="quick-link">
              <FaShippingFast /> Track Your Order
            </Link>
            <Link to="/return-policy" className="quick-link">
              <FaExchangeAlt /> Return Policy
            </Link>
            <Link to="/size-guide" className="quick-link">
              <FaUserCheck /> Size Guide
            </Link>
            <Link to="/warranty" className="quick-link">
              <FaShieldAlt /> Product Warranty
            </Link>
            <Link to="/bulk-orders" className="quick-link">
              <FaBox /> Bulk Orders
            </Link>
            <Link to="/store-locator" className="quick-link">
              <FaClock /> Store Locator
            </Link>
          </div>
        </section>

       
      </div>
    </div>
  );
};

export default HelpCenter;