import React from 'react';
import { FaCheckCircle, FaShoppingBag, FaHome } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import './OrderSuccess.css';

const OrderSuccess = () => {
  const orderNumber = Math.floor(Math.random() * 1000000000);

  return (
    <div className="order-success">
      <div className="success-card">
        <FaCheckCircle className="success-icon" />
        <h1>Order Placed Successfully!</h1>
        <p className="order-number">Order #: {orderNumber}</p>
        <p className="confirmation-message">
          Thank you for your purchase. Your order has been confirmed and will be shipped soon.
        </p>
        
        <div className="success-details">
          <div className="detail-item">
            <FaShoppingBag />
            <div>
              <h3>Estimated Delivery</h3>
              <p>3-5 Business Days</p>
            </div>
          </div>
          <div className="detail-item">
            <FaShoppingBag />
            <div>
              <h3>Shipping Address</h3>
              <p>Your address details will be sent via email</p>
            </div>
          </div>
        </div>

        <div className="success-actions">
          <Link to="/" className="btn btn-primary">
            <FaHome /> Continue Shopping
          </Link>
          <Link to="/orders" className="btn btn-secondary">
            View Order Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;