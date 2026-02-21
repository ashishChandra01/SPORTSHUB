import React from 'react';
import './AboutUs.css';
import { FaBullseye, FaUsers, FaTrophy, FaShieldAlt, FaShippingFast, FaHandsHelping } from 'react-icons/fa';

const AboutUs = () => {
  return (
    <div className="about-us-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="hero-overlay">
          <div className="hero-content">
            <h1>About Sports Hub</h1>
            <p>Your Ultimate Sports Equipment Destination</p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="our-story">
        <div className="container">
          <div className="story-content">
            <div className="story-text">
              <h2>Our Journey</h2>
              <p>
                Founded in 2012, Sports Hub began as a small sports equipment store in Darbhanga, Bihar. 
                What started as a passion project for sports enthusiasts has now grown into one of the 
                leading sports equipment retailers in Northern India.
              </p>
              <p>
                Our mission has always been simple: to provide high-quality sports equipment to athletes 
                of all levels, from beginners to professionals, at affordable prices.
              </p>
            </div>
            <div className="story-image">
              <img 
                src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80" 
                alt="Sports Hub Store"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="our-values">
        <div className="container">
          <h2>Our Core Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">
                <FaBullseye />
              </div>
              <h3>Quality First</h3>
              <p>We source products only from trusted brands and manufacturers, ensuring durability and performance.</p>
            </div>
            
            <div className="value-card">
              <div className="value-icon">
                <FaUsers />
              </div>
              <h3>Customer Focus</h3>
              <p>Our customers are our priority. We provide expert guidance and after-sales support.</p>
            </div>
            
            <div className="value-card">
              <div className="value-icon">
                <FaTrophy />
              </div>
              <h3>Performance Driven</h3>
              <p>We understand the needs of athletes and provide equipment that enhances performance.</p>
            </div>
            
            <div className="value-card">
              <div className="value-icon">
                <FaShieldAlt />
              </div>
              <h3>Trust & Reliability</h3>
              <p>Every product comes with a warranty and our commitment to quality service.</p>
            </div>
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="what-we-offer">
        <div className="container">
          <h2>What Makes Us Different</h2>
          <div className="offerings">
            <div className="offering">
              <FaShippingFast className="offering-icon" />
              <div className="offering-content">
                <h3>Wide Range of Products</h3>
                <p>60+ sports categories with 6000+ products from 50+ top brands</p>
              </div>
            </div>
            
            <div className="offering">
              <FaHandsHelping className="offering-icon" />
              <div className="offering-content">
                <h3>Expert Guidance</h3>
                <p>Our team includes former athletes who provide personalized recommendations</p>
              </div>
            </div>
            
            <div className="offering">
              <FaShieldAlt className="offering-icon" />
              <div className="offering-content">
                <h3>Quality Assurance</h3>
                <p>Every product undergoes rigorous quality checks before reaching you</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Store Location */}
      <section className="store-location">
        <div className="container">
          <h2>Visit Our Store</h2>
          <div className="location-content">
            <div className="location-info">
              <h3>Sports Hub Main Store</h3>
              <p className="address">
                Nehru Stadium,
                SH 50, PWD Colony,<br />
                Laheriasarai, Darbhanga,<br />
                Bihar 846001, India
              </p>
              
              <div className="store-details">
                <div className="detail">
                  <strong>Store Hours:</strong>
                  <p>Monday - Friday: 9:00 AM - 8:00 PM</p>
                  <p>Saturday - Sunday: 9:00 AM - 9:00 PM</p>
                </div>
                
                <div className="detail">
                  <strong>Contact:</strong>
                  <p>Phone: +91 98523 80932</p>
                  <p>Email: Sinhasportshub@gmail.com</p>
                </div>
              </div>
            </div>
            
            <div className="location-map">
              <iframe
                title="Sports Hub Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3585.690137162273!2d85.89912317538364!3d26.036204777205705!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed57e2c0b1c2b5%3A0x1d8b4eefcf1a9d9c!2sLaheriasarai%2C%20Darbhanga%2C%20Bihar%20846001!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="our-team">
        <div className="container">
          <h2>Meet Our Team</h2>
          <div className="team-grid">
            <div className="team-member">
              <img 
                src="https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=400&q=80" 
                alt="Founder"
              />
              <h3>Name</h3>
              <p className="role">Founder & CEO</p>
              <p>Former National Level Cricket Player</p>
            </div>
            
            <div className="team-member">
              <img 
                src="https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&q=80" 
                alt="Operations Manager"
              />
              <h3>Name</h3>
              <p className="role">Operations Manager</p>
              <p>Sports Management Graduate</p>
            </div>
            
            <div className="team-member">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w-400&q=80" 
                alt="Product Expert"
              />
              <h3>Name</h3>
              <p className="role">Product Expert</p>
              <p>Former Badminton Coach</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta-section">
        <div className="container">
          <h2>Ready to Gear Up?</h2>
          <p>Visit our store or shop online for the best sports equipment</p>
          <div className="cta-buttons">
            <a href="/shop" className="btn btn-primary">Shop Now</a>
            <a href="/contact" className="btn btn-secondary">Contact Us</a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;