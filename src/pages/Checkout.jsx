import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';
import { 
  FaCreditCard, 
  FaShippingFast, 
  FaLock, 
  FaCheckCircle,
  FaUser,
  FaPhone,
  FaMapMarkerAlt,
  FaCity,
  FaEnvelope,
  FaHome
} from 'react-icons/fa';
import './Checkout.css';

const Checkout = () => {
  const { cart, getCartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: 'Bihar',
    pincode: '',
    paymentMethod: 'cod'
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      clearCart();
      navigate('/order-success');
      setLoading(false);
    }, 2000);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const calculateTotal = () => {
    const subtotal = getCartTotal();
    const shipping = 99;
    const tax = subtotal * 0.18;
    return subtotal + shipping + tax;
  };

  if (cart.length === 0) {
    return (
      <div className="empty-cart-checkout">
        <div className="empty-container">
          <FaShippingFast className="empty-icon" />
          <h2>Your cart is empty</h2>
          <p>Add some items to your cart before checkout</p>
          <Link to="/shop" className="btn btn-primary">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="container">
        <div className="checkout-header">
          <h1><FaLock /> Secure Checkout</h1>
          <div className="checkout-steps">
            <div className="step active">
              <div className="step-number">1</div>
              <span>Information</span>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <span>Shipping</span>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <span>Payment</span>
            </div>
          </div>
        </div>

        <div className="checkout-content">
          {/* Left Column - Form */}
          <div className="checkout-form-section">
            <h2>Shipping Information</h2>
            
            <form onSubmit={handleSubmit} className="checkout-form">
              <div className="form-row">
                <div className="form-group">
                  <label>
                    <FaUser /> First Name *
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    placeholder="Enter your first name"
                  />
                </div>
                
                <div className="form-group">
                  <label>
                    <FaUser /> Last Name *
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    placeholder="Enter your last name"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>
                    <FaEnvelope /> Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="Enter your email"
                  />
                </div>
                
                <div className="form-group">
                  <label>
                    <FaPhone /> Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="Enter your phone number"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>
                  <FaMapMarkerAlt /> Address *
                </label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                  rows="3"
                  placeholder="Enter your complete address"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>
                    <FaCity /> City *
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    required
                    placeholder="Enter your city"
                  />
                </div>
                
                <div className="form-group">
                  <label>State *</label>
                  <select
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    required
                  >
                    <option value="Bihar">Bihar</option>
                    <option value="Delhi">Delhi</option>
                    <option value="Maharashtra">Maharashtra</option>
                    <option value="Karnataka">Karnataka</option>
                    <option value="Tamil Nadu">Tamil Nadu</option>
                    <option value="West Bengal">West Bengal</option>
                    <option value="Uttar Pradesh">Uttar Pradesh</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label>Pincode *</label>
                  <input
                    type="text"
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleChange}
                    required
                    placeholder="Enter pincode"
                    pattern="[0-9]{6}"
                    maxLength="6"
                  />
                </div>
              </div>

              <h2>Payment Method</h2>
              <div className="payment-methods">
                <label className="payment-option">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    checked={formData.paymentMethod === 'cod'}
                    onChange={handleChange}
                  />
                  <div className="payment-content">
                    <FaShippingFast className="payment-icon" />
                    <div>
                      <h4>Cash on Delivery</h4>
                      <p>Pay when you receive your order</p>
                    </div>
                  </div>
                </label>
                
                <label className="payment-option">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="card"
                    checked={formData.paymentMethod === 'card'}
                    onChange={handleChange}
                  />
                  <div className="payment-content">
                    <FaCreditCard className="payment-icon" />
                    <div>
                      <h4>Credit/Debit Card</h4>
                      <p>Pay securely with your card</p>
                    </div>
                  </div>
                </label>
                
                <label className="payment-option">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="upi"
                    checked={formData.paymentMethod === 'upi'}
                    onChange={handleChange}
                  />
                  <div className="payment-content">
                    <div className="payment-icon upi-icon">UPI</div>
                    <div>
                      <h4>UPI Payment</h4>
                      <p>Pay with PhonePe, Google Pay, etc.</p>
                    </div>
                  </div>
                </label>
              </div>

              <div className="form-agreement">
                <input type="checkbox" id="terms" required />
                <label htmlFor="terms">
                  I agree to the <Link to="/terms">Terms of Service</Link> and <Link to="/privacy">Privacy Policy</Link>
                </label>
              </div>

              <button type="submit" className="place-order-btn" disabled={loading}>
                {loading ? 'Processing...' : `Place Order - ₹${calculateTotal().toLocaleString()}`}
              </button>
            </form>
          </div>

          {/* Right Column - Order Summary */}
          <div className="order-summary-section">
            <h2>Order Summary</h2>
            <div className="order-summary-card">
              <div className="summary-items">
                {cart.map(item => (
                  <div key={item.id} className="summary-item">
                    <img src={item.img || item.image} alt={item.title} />
                    <div className="item-details">
                      <h4>{item.title}</h4>
                      <p>Qty: {item.quantity}</p>
                    </div>
                    <div className="item-price">
                      ₹{(item.price * item.quantity).toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>

              <div className="summary-totals">
                <div className="total-row">
                  <span>Subtotal</span>
                  <span>₹{getCartTotal().toLocaleString()}</span>
                </div>
                <div className="total-row">
                  <span>Shipping</span>
                  <span>₹99</span>
                </div>
                <div className="total-row">
                  <span>Tax (18% GST)</span>
                  <span>₹{(getCartTotal() * 0.18).toLocaleString()}</span>
                </div>
                <div className="total-divider"></div>
                <div className="total-row grand-total">
                  <span>Total</span>
                  <span>₹{calculateTotal().toLocaleString()}</span>
                </div>
              </div>

              <div className="security-features">
                <div className="security-item">
                  <FaLock />
                  <span>Secure Payment</span>
                </div>
                <div className="security-item">
                  <FaCheckCircle />
                  <span>30-Day Return Policy</span>
                </div>
                <div className="security-item">
                  <FaShippingFast />
                  <span>Free Shipping on ₹999+</span>
                </div>
              </div>
            </div>

            <div className="need-help">
              <h3>Need Help?</h3>
              <p>Call us at <strong>+91 98765 43210</strong></p>
              <p>Email: <strong>support@sportshub.com</strong></p>
              <Link to="/help" className="help-link">Visit Help Center</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;