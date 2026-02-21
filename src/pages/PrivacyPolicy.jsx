import React from 'react';
import { FaShieldAlt, FaUserLock, FaDatabase, FaEnvelope } from 'react-icons/fa';
import './PrivacyPolicy.css';

const PrivacyPolicy = () => {
  return (
    <div className="privacy-policy-page">
      <div className="container">
        {/* Header */}
        <div className="privacy-header">
          {/* <FaShieldAlt className="header-icon" /> */}
          <h1>Privacy Policy</h1>
          <p className="last-updated">Last updated: January 1, 2024</p>
        </div>

        {/* Introduction */}
        <section className="policy-section">
          <h2>Introduction</h2>
          <p>
            At Sports Hub ("we", "our", or "us"), we are committed to protecting your privacy. 
            This Privacy Policy explains how we collect, use, disclose, and safeguard your 
            information when you visit our website www.sportshub.com or make a purchase from us.
          </p>
          <p>
            Please read this Privacy Policy carefully. By accessing or using our Service, 
            you agree to the collection and use of information in accordance with this policy.
          </p>
        </section>

        {/* Information We Collect */}
        <section className="policy-section">
          <h2>Information We Collect</h2>
          
          <div className="info-category">
            <h3><FaUserLock /> Personal Information</h3>
            <p>We collect personal information that you voluntarily provide to us:</p>
            <ul>
              <li><strong>Name and contact details:</strong> First name, last name, email address, phone number</li>
              <li><strong>Account information:</strong> Username, password, profile picture</li>
              <li><strong>Demographic information:</strong> Age, gender, preferences</li>
              <li><strong>Communication data:</strong> Messages, feedback, reviews</li>
            </ul>
          </div>

          <div className="info-category">
            <h3><FaDatabase /> Transaction Information</h3>
            <p>When you make a purchase, we collect:</p>
            <ul>
              <li>Billing and shipping addresses</li>
              <li>Payment information (processed securely by our payment partners)</li>
              <li>Order history and purchase details</li>
              <li>Product preferences and wishlist items</li>
            </ul>
          </div>

          <div className="info-category">
            <h3>Automatically Collected Information</h3>
            <p>We automatically collect certain information when you visit our website:</p>
            <ul>
              <li><strong>Device information:</strong> IP address, browser type, operating system</li>
              <li><strong>Usage data:</strong> Pages visited, time spent, click patterns</li>
              <li><strong>Location data:</strong> General location based on IP address</li>
              <li><strong>Cookies and tracking technologies:</strong> For functionality and analytics</li>
            </ul>
          </div>
        </section>

        {/* How We Use Your Information */}
        <section className="policy-section">
          <h2>How We Use Your Information</h2>
          <div className="usage-grid">
            <div className="usage-card">
              <h4>Order Processing</h4>
              <p>To process and fulfill your orders, send order confirmations, and provide customer support</p>
            </div>
            <div className="usage-card">
              <h4>Service Improvement</h4>
              <p>To analyze usage patterns and improve our website functionality and user experience</p>
            </div>
            <div className="usage-card">
              <h4>Communication</h4>
              <p>To send transactional emails, respond to inquiries, and provide updates about your orders</p>
            </div>
            <div className="usage-card">
              <h4>Personalization</h4>
              <p>To personalize your experience and show relevant product recommendations</p>
            </div>
            <div className="usage-card">
              <h4>Security</h4>
              <p>To detect and prevent fraud, unauthorized activities, and security breaches</p>
            </div>
            <div className="usage-card">
              <h4>Legal Compliance</h4>
              <p>To comply with legal obligations and respond to lawful requests</p>
            </div>
          </div>
        </section>

        {/* Information Sharing */}
        <section className="policy-section">
          <h2>Information Sharing and Disclosure</h2>
          <p>We do not sell your personal information. We may share your information with:</p>
          
          <div className="sharing-item">
            <h4>Service Providers</h4>
            <p>
              Trusted third parties who assist us in operating our website, conducting our business, 
              or servicing you (payment processors, shipping carriers, email service providers).
            </p>
          </div>

          <div className="sharing-item">
            <h4>Legal Requirements</h4>
            <p>
              When required by law or to respond to legal process, to protect our rights, 
              or to prevent fraud or imminent harm.
            </p>
          </div>

          <div className="sharing-item">
            <h4>Business Transfers</h4>
            <p>
              In connection with any merger, sale of company assets, financing, or acquisition 
              of all or a portion of our business.
            </p>
          </div>

          <div className="sharing-item">
            <h4>With Your Consent</h4>
            <p>
              We may share your information with other third parties when you give us explicit 
              consent to do so.
            </p>
          </div>
        </section>

        {/* Data Security */}
        <section className="policy-section">
          <h2>Data Security</h2>
          <p>We implement appropriate technical and organizational security measures to protect your personal information:</p>
          
          <div className="security-features">
            <div className="security-feature">
              <h4>Encryption</h4>
              <p>256-bit SSL encryption for all data transmissions</p>
            </div>
            <div className="security-feature">
              <h4>Access Controls</h4>
              <p>Strict access controls and authentication procedures</p>
            </div>
            <div className="security-feature">
              <h4>Regular Audits</h4>
              <p>Regular security audits and vulnerability assessments</p>
            </div>
            <div className="security-feature">
              <h4>PCI Compliance</h4>
              <p>PCI DSS compliant payment processing</p>
            </div>
            <div className="security-feature">
              <h4>Data Minimization</h4>
              <p>Collecting only necessary information</p>
            </div>
            <div className="security-feature">
              <h4>Employee Training</h4>
              <p>Regular privacy and security training for employees</p>
            </div>
          </div>
        </section>

        {/* Your Rights */}
        <section className="policy-section">
          <h2>Your Privacy Rights</h2>
          <p>You have the following rights regarding your personal information:</p>
          
          <div className="rights-grid">
            <div className="right-card">
              <h4>Right to Access</h4>
              <p>Request a copy of your personal information we hold</p>
            </div>
            <div className="right-card">
              <h4>Right to Correction</h4>
              <p>Request correction of inaccurate or incomplete information</p>
            </div>
            <div className="right-card">
              <h4>Right to Deletion</h4>
              <p>Request deletion of your personal information</p>
            </div>
            <div className="right-card">
              <h4>Right to Object</h4>
              <p>Object to processing of your personal information</p>
            </div>
            <div className="right-card">
              <h4>Right to Restriction</h4>
              <p>Request restriction of processing your information</p>
            </div>
            <div className="right-card">
              <h4>Right to Withdraw Consent</h4>
              <p>Withdraw your consent at any time</p>
            </div>
          </div>

          <p className="rights-note">
            To exercise any of these rights, please contact us using the information below. 
            We will respond to your request within 30 days.
          </p>
        </section>

        {/* Cookies */}
        <section className="policy-section">
          <h2>Cookies and Tracking Technologies</h2>
          <p>We use cookies and similar tracking technologies to:</p>
          <ul>
            <li>Remember your preferences and settings</li>
            <li>Understand how you use our website</li>
            <li>Deliver relevant advertisements</li>
            <li>Improve website performance</li>
          </ul>
          <p>
            You can control cookies through your browser settings. However, disabling cookies 
            may affect your experience on our website.
          </p>
        </section>

        {/* Children's Privacy */}
        <section className="policy-section">
          <h2>Children's Privacy</h2>
          <p>
            Our Service is not intended for children under the age of 13. We do not knowingly 
            collect personal information from children under 13. If you are a parent or guardian 
            and believe your child has provided us with personal information, please contact us.
          </p>
        </section>

        {/* Changes to Policy */}
        <section className="policy-section">
          <h2>Changes to This Privacy Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. We will notify you of any 
            changes by posting the new Privacy Policy on this page and updating the "Last updated" date.
          </p>
          <p>
            We encourage you to review this Privacy Policy periodically for any changes. 
            Changes to this Privacy Policy are effective when they are posted on this page.
          </p>
        </section>

       
      </div>
    </div>
  );
};

export default PrivacyPolicy;