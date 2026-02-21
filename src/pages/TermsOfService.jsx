import React from 'react';
import { 
  FaFileContract, 
  FaUserCheck, 
  FaShoppingCart, 
  FaShieldAlt,
  FaBalanceScale,
  FaExclamationTriangle,
  FaGavel,
  FaHandshake,
  FaShippingFast,       
  FaExchangeAlt,        
  FaInfoCircle,         
  FaCopyright,          
  FaUserShield,         
  FaCheckCircle         
} from 'react-icons/fa';
import './TermsOfService.css';
                                                                                                                                                                                                          
const TermsOfService = () => {
  return (
    <div className="terms-of-service-page">
      <div className="container">
        {/* Header */}
        <div className="terms-header">
          {/* <FaFileContract className="header-icon" /> */}
          <h1>Terms of Service</h1>
          <p className="effective-date">Effective: January 1, 2024</p>
        </div>

        {/* Introduction */}
        <section className="terms-section intro">
          <h2>Welcome to Sports Hub</h2>
          <p>
            These Terms of Service ("Terms") govern your access to and use of the Sports Hub website 
            (www.sportshub.com), mobile applications, and services (collectively, the "Service"). 
            By accessing or using our Service, you agree to be bound by these Terms.
          </p>
          <div className="notice-box">
            <FaExclamationTriangle />
            <p>
              <strong>Important:</strong> Please read these Terms carefully. If you do not agree 
              with any part of these Terms, you must not use our Service.
            </p>
          </div>
        </section>

        {/* Account Terms */}
        <section className="terms-section">
          <h2><FaUserCheck /> 1. Account Registration</h2>
          <div className="terms-content">
            <h3>1.1 Eligibility</h3>
            <p>
              To use our Service, you must be at least 18 years old or have reached the age of 
              majority in your jurisdiction. By creating an account, you represent that you meet 
              these requirements.
            </p>

            <h3>1.2 Account Security</h3>
            <p>You are responsible for:</p>
            <ul>
              <li>Maintaining the confidentiality of your account credentials</li>
              <li>All activities that occur under your account</li>
              <li>Providing accurate and complete information</li>
              <li>Promptly updating your information if it changes</li>
            </ul>

            <h3>1.3 Account Termination</h3>
            <p>
              We reserve the right to suspend or terminate your account if you violate these Terms 
              or engage in fraudulent activities.
            </p>
          </div>
        </section>

        {/* Ordering and Payment */}
        <section className="terms-section">
          <h2><FaShoppingCart /> 2. Orders and Payments</h2>
          <div className="terms-content">
            <h3>2.1 Order Acceptance</h3>
            <p>
              All orders are subject to acceptance and availability. We reserve the right to 
              refuse or cancel any order for any reason, including:
            </p>
            <ul>
              <li>Product unavailability</li>
              <li>Errors in product information or pricing</li>
              <li>Suspected fraudulent activity</li>
              <li>Violation of these Terms</li>
            </ul>

            <h3>2.2 Pricing and Taxes</h3>
            <p>All prices are in Indian Rupees (₹) and include applicable taxes unless stated otherwise.</p>
            <ul>
              <li>Prices are subject to change without notice</li>
              <li>Shipping charges are calculated at checkout</li>
              <li>You are responsible for any customs duties for international orders</li>
            </ul>

            <h3>2.3 Payment Methods</h3>
            <p>We accept the following payment methods:</p>
            <div className="payment-methods-list">
              <div className="payment-method">Credit/Debit Cards</div>
              <div className="payment-method">UPI</div>
              <div className="payment-method">Net Banking</div>
              <div className="payment-method">Cash on Delivery</div>
              <div className="payment-method">Wallets</div>
            </div>
          </div>
        </section>

       {/* Shipping and Delivery */}
<section className="terms-section">
  <h2><FaShippingFast /> 3. Shipping and Delivery</h2>
  <div className="terms-content">
    <h3>3.1 Delivery Areas</h3>
    <p>
      We currently ship to all major cities and towns in India. International shipping is 
      available to select countries. Delivery timelines vary based on location.
    </p>
    
    <h3>3.2 Delivery Times</h3>
    <p>Standard delivery times:</p>
    <ul>
      <li>Metro cities: 3-5 business days</li>
      <li>Other cities: 5-7 business days</li>
      <li>Tier 3 cities & rural areas: 7-10 business days</li>
      <li>International: 10-20 business days (depending on destination)</li>
    </ul>
    <p className="note">
      <strong>Note:</strong> Delivery times are estimates and not guaranteed. Factors such as 
      weather conditions, customs clearance, and logistical issues may affect delivery times.
    </p>

    <h3>3.3 Shipping Charges</h3>
    <p>Shipping charges are calculated based on:</p>
    <ul>
      <li>Delivery location</li>
      <li>Package weight and dimensions</li>
      <li>Shipping method selected</li>
      <li>Order value (free shipping may apply for orders above ₹999)</li>
    </ul>

    <h3>3.4 Failed Deliveries</h3>
    <p>If delivery attempts fail due to:</p>
    <ul>
      <li>Incorrect address provided</li>
      <li>Recipient not available</li>
      <li>Refusal to accept delivery</li>
    </ul>
    <p>
      Additional charges may apply for re-delivery, or the order may be returned to us. 
      Refunds for returned items will be issued minus shipping and handling fees.
    </p>
  </div>
</section>

{/* Returns and Refunds */}
<section className="terms-section">
  <h2><FaExchangeAlt /> 4. Returns and Refunds</h2>
  <div className="terms-content">
    <h3>4.1 Return Policy</h3>
    <p>We offer a 15-day return policy from the date of delivery for most items. Exceptions include:</p>
    <ul>
      <li>Personalized or custom-made products</li>
      <li>Underwear and swimwear (for hygiene reasons)</li>
      <li>Clearance or final sale items</li>
      <li>Opened electronics and software</li>
    </ul>

    <h3>4.2 Return Conditions</h3>
    <p>To be eligible for return, items must be:</p>
    <ul>
      <li>Unused and in original condition</li>
      <li>In original packaging with all tags attached</li>
      <li>Accompanied by the original invoice</li>
      <li>Free from any damage, stains, or alterations</li>
    </ul>

    <h3>4.3 Refund Process</h3>
    <p>Refunds are processed within 7-10 business days after we receive and inspect the returned item:</p>
    <ul>
      <li>Refunds are issued to the original payment method</li>
      <li>Shipping charges are non-refundable (except for defective items)</li>
      <li>Return shipping is free for defective or wrong items</li>
      <li>Store credit option available for faster processing</li>
    </ul>

    <h3>4.4 Exchanges</h3>
    <p>
      We offer size/color exchanges for eligible items within the return period. 
      Exchange requests are subject to product availability.
    </p>
  </div>
</section>

{/* Product Information */}
<section className="terms-section">
  <h2><FaInfoCircle /> 5. Product Information</h2>
  <div className="terms-content">
    <h3>5.1 Accuracy</h3>
    <p>
      We strive to provide accurate product information, including descriptions, images, 
      and specifications. However, we cannot guarantee that:
    </p>
    <ul>
      <li>Colors displayed on your screen match the actual product</li>
      <li>Product descriptions are error-free</li>
      <li>All features are available in all regions</li>
    </ul>

    <h3>5.2 Availability</h3>
    <p>
      Products are subject to availability. If an item becomes unavailable after you place 
      an order, we will notify you and offer alternatives or a full refund.
    </p>

    <h3>5.3 Pricing Errors</h3>
    <p>
      In the event of a pricing error, we reserve the right to cancel orders placed at 
      the incorrect price. We will notify you and provide the option to purchase at the 
      correct price or receive a refund.
    </p>
  </div>
</section>

{/* Intellectual Property */}
<section className="terms-section">
  <h2><FaCopyright /> 6. Intellectual Property</h2>
  <div className="terms-content">
    <h3>6.1 Our Content</h3>
    <p>
      All content on our Service, including text, graphics, logos, images, software, 
      and source code, is owned by Sports Hub or our licensors and is protected by 
      copyright, trademark, and other intellectual property laws.
    </p>

    <h3>6.2 Limited License</h3>
    <p>
      We grant you a limited, non-exclusive, non-transferable license to access and 
      use our Service for personal, non-commercial purposes. This license does not include:
    </p>
    <ul>
      <li>Resale or commercial use of our Service or content</li>
      <li>Collection and use of product listings or descriptions</li>
      <li>Derivative use of our Service or content</li>
      <li>Downloading or copying account information for others' benefit</li>
    </ul>

    <h3>6.3 User Content</h3>
    <p>
      By submitting reviews, comments, photos, or other content ("User Content"), you grant 
      us a non-exclusive, royalty-free, perpetual, irrevocable right to use, reproduce, 
      modify, adapt, publish, translate, and distribute such content worldwide.
    </p>
  </div>
</section>

{/* User Conduct */}
<section className="terms-section">
  <h2><FaUserShield /> 7. User Conduct</h2>
  <div className="terms-content">
    <h3>7.1 Prohibited Activities</h3>
    <p>You agree not to:</p>
    <ul>
      <li>Use our Service for any illegal purpose</li>
      <li>Violate any laws in your jurisdiction</li>
      <li>Infringe upon our intellectual property rights</li>
      <li>Harass, abuse, or harm other users</li>
      <li>Submit false or misleading information</li>
      <li>Transmit viruses or malicious code</li>
      <li>Attempt to gain unauthorized access to our systems</li>
      <li>Interfere with the proper functioning of our Service</li>
      <li>Use automated systems to access our Service</li>
    </ul>

    <h3>7.2 Reviews and Comments</h3>
    <p>User reviews and comments must:</p>
    <ul>
      <li>Be relevant to the product or service</li>
      <li>Be truthful and based on actual experience</li>
      <li>Not contain offensive, defamatory, or inappropriate language</li>
      <li>Not disclose personal information about others</li>
      <li>Not promote competing products or services</li>
    </ul>
    <p>We reserve the right to remove any content that violates these guidelines.</p>
  </div>
</section>

{/* Liability and Disclaimers */}
<section className="terms-section">
  <h2><FaBalanceScale /> 8. Liability and Disclaimers</h2>
  <div className="terms-content">
    <h3>8.1 Service Availability</h3>
    <p>
      We strive to keep our Service available 24/7, but we do not guarantee uninterrupted, 
      secure, or error-free operation. We may temporarily suspend access for maintenance, 
      upgrades, or other reasons.
    </p>

    <h3>8.2 Product Warranty</h3>
    <p>
      Products are sold "as is" unless otherwise specified. Manufacturer warranties, 
      if any, are provided by the manufacturers and not by Sports Hub.
    </p>

    <h3>8.3 Limitation of Liability</h3>
    <p>
      To the maximum extent permitted by law, Sports Hub shall not be liable for:
    </p>
    <ul>
      <li>Indirect, incidental, or consequential damages</li>
      <li>Loss of profits, data, or business opportunities</li>
      <li>Damages exceeding the amount you paid for the product</li>
      <li>Issues arising from misuse or unauthorized modifications</li>
    </ul>

    <h3>8.4 Indemnification</h3>
    <p>
      You agree to indemnify and hold harmless Sports Hub, its officers, directors, 
      employees, and agents from any claims, damages, losses, or expenses arising from:
    </p>
    <ul>
      <li>Your use of our Service</li>
      <li>Your violation of these Terms</li>
      <li>Your violation of any rights of another</li>
      <li>Your conduct in connection with our Service</li>
    </ul>
  </div>
</section>

{/* Privacy */}
<section className="terms-section">
  <h2><FaShieldAlt /> 9. Privacy</h2>
  <div className="terms-content">
    <h3>9.1 Privacy Policy</h3>
    <p>
      Your privacy is important to us. Our <a href="/privacy-policy">Privacy Policy</a> explains 
      how we collect, use, and protect your personal information. By using our Service, 
      you consent to our collection and use of your information as described in the Privacy Policy.
    </p>

    <h3>9.2 Data Security</h3>
    <p>
      We implement reasonable security measures to protect your information, but we cannot 
      guarantee absolute security. You are responsible for maintaining the security of your 
      account credentials.
    </p>
  </div>
</section>

{/* Changes to Terms */}
<section className="terms-section">
  <h2><FaExclamationTriangle /> 10. Changes to Terms</h2>
  <div className="terms-content">
    <h3>10.1 Updates</h3>
    <p>
      We may update these Terms from time to time. We will notify you of significant 
      changes by posting the new Terms on our Service and updating the effective date. 
      Your continued use of our Service after changes constitutes acceptance of the new Terms.
    </p>

    <h3>10.2 Notification</h3>
    <p>
      For major changes, we may also provide additional notification through email or 
      in-app notifications. It is your responsibility to review the Terms periodically 
      for updates.
    </p>
  </div>
</section>

{/* Governing Law */}
<section className="terms-section">
  <h2><FaGavel /> 11. Governing Law</h2>
  <div className="terms-content">
    <h3>11.1 Jurisdiction</h3>
    <p>
      These Terms shall be governed by and construed in accordance with the laws of India, 
      without regard to its conflict of law provisions.
    </p>

    <h3>11.2 Dispute Resolution</h3>
    <p>
      Any disputes arising from these Terms or your use of our Service shall be subject 
      to the exclusive jurisdiction of the courts in Mumbai, Maharashtra.
    </p>

    <h3>11.3 Severability</h3>
    <p>
      If any provision of these Terms is found to be invalid or unenforceable, the 
      remaining provisions will continue to be valid and enforceable.
    </p>
  </div>
</section>

{/* Contact Information */}
<section className="terms-section">
  <h2><FaHandshake /> 12. Contact Us</h2>
  <div className="terms-content">
    <h3>12.1 Questions</h3>
    <p>
      If you have any questions about these Terms, please contact us:
    </p>
    <div className="contact-details">
      <div className="contact-item">
        <strong>Email:</strong> Sinhasportshub@gmail.com
      </div>
      <div className="contact-item">
        <strong>Phone:</strong> +91-9852-380-932
      </div>
      <div className="contact-item">
        <strong>Address:</strong><br />
        Nehru Stadium.<br />
        SH 50, PWD Colony<br />
        Laheriasarai, Darbhanga, Bihar 846001<br />
        India
      </div>
      <div className="contact-item">
        <strong>Business Hours:</strong> Monday-Friday, 9:00 AM - 6:00 PM IST
      </div>
    </div>

    <h3>12.2 Complaints</h3>
    <p>
      For complaints regarding products or services, please contact our customer service 
      team at Sinhasportshub@gmail.com or call +91-9852-380-932.
    </p>
  </div>
</section>

{/* Acceptance Section */}
{/* <section className="terms-section acceptance">
  <div className="acceptance-box">
    <h2><FaCheckCircle /> Acceptance of Terms</h2>
    <p>
      By using our Service, you acknowledge that you have read, understood, and agree to 
      be bound by these Terms of Service, including our Privacy Policy and other policies 
      referenced herein.
    </p>
    <p className="last-updated">
      <strong>Last Updated:</strong> December 15, 2023
    </p>
  </div>
</section> */}
</div>
</div>
);
};

export default TermsOfService;