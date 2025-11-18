import React, { useContext, useState } from 'react';
import './Payment.css';
import { ShopContext } from '../../Context/ShopContext';

const Payment = ({ onClose }) => {
    const { paymentMethod, setPaymentMethod, shippingInfo, updateShippingInfo, processPayment, getTotalCartAmount } = useContext(ShopContext);
    const [formData, setFormData] = useState(shippingInfo);
    const [cardData, setCardData] = useState({
        cardNumber: '',
        expiry: '',
        cvv: ''
    });

    const handleShippingChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleCardChange = (e) => {
        const { name, value } = e.target;
        setCardData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        updateShippingInfo(formData);
        processPayment(getTotalCartAmount());
    };

    const isFormValid = formData.name && formData.email && formData.phone && 
                        formData.address && formData.city && formData.zipcode;

    return (
        <div className="payment-modal">
            <div className="payment-container">
                <button className="payment-close" onClick={onClose}>✕</button>

                <h2>Checkout</h2>

                <form onSubmit={handleSubmit}>
                    {/* Shipping Information */}
                    <div className="payment-section">
                        <h3>📦 Shipping Information</h3>
                        <div className="form-grid">
                            <input
                                type="text"
                                name="name"
                                placeholder="Full Name"
                                value={formData.name}
                                onChange={handleShippingChange}
                                required
                            />
                            <input
                                type="email"
                                name="email"
                                placeholder="Email"
                                value={formData.email}
                                onChange={handleShippingChange}
                                required
                            />
                            <input
                                type="tel"
                                name="phone"
                                placeholder="Phone Number"
                                value={formData.phone}
                                onChange={handleShippingChange}
                                required
                            />
                            <input
                                type="text"
                                name="address"
                                placeholder="Address"
                                value={formData.address}
                                onChange={handleShippingChange}
                                required
                            />
                            <input
                                type="text"
                                name="city"
                                placeholder="City"
                                value={formData.city}
                                onChange={handleShippingChange}
                                required
                            />
                            <input
                                type="text"
                                name="zipcode"
                                placeholder="Zip Code"
                                value={formData.zipcode}
                                onChange={handleShippingChange}
                                required
                            />
                        </div>
                    </div>

                    {/* Payment Method Selection */}
                    <div className="payment-section">
                        <h3>💳 Payment Method</h3>
                        <div className="payment-methods">
                            {[
                                { id: 'card', label: '🏧 Credit/Debit Card', icon: '💳' },
                                { id: 'upi', label: '📱 UPI', icon: '📱' },
                                { id: 'wallet', label: '👛 Digital Wallet', icon: '👛' },
                                { id: 'bank', label: '🏦 Bank Transfer', icon: '🏦' }
                            ].map(method => (
                                <label key={method.id} className="payment-method-option">
                                    <input
                                        type="radio"
                                        name="payment-method"
                                        value={method.id}
                                        checked={paymentMethod === method.id}
                                        onChange={(e) => setPaymentMethod(e.target.value)}
                                    />
                                    <span className="method-label">{method.label}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Card Details (if card selected) */}
                    {paymentMethod === 'card' && (
                        <div className="payment-section">
                            <h3>Card Details</h3>
                            <input
                                type="text"
                                name="cardNumber"
                                placeholder="Card Number (16 digits)"
                                maxLength="16"
                                value={cardData.cardNumber}
                                onChange={handleCardChange}
                                required
                            />
                            <div className="card-details">
                                <input
                                    type="text"
                                    name="expiry"
                                    placeholder="MM/YY"
                                    maxLength="5"
                                    value={cardData.expiry}
                                    onChange={handleCardChange}
                                    required
                                />
                                <input
                                    type="password"
                                    name="cvv"
                                    placeholder="CVV"
                                    maxLength="3"
                                    value={cardData.cvv}
                                    onChange={handleCardChange}
                                    required
                                />
                            </div>
                        </div>
                    )}

                    {/* Order Summary */}
                    <div className="payment-section order-summary">
                        <h3>Order Summary</h3>
                        <div className="summary-item">
                            <span>Subtotal:</span>
                            <span>₹{getTotalCartAmount()}</span>
                        </div>
                        <div className="summary-item">
                            <span>Shipping:</span>
                            <span>Free</span>
                        </div>
                        <div className="summary-item">
                            <span>Tax (10%):</span>
                            <span>₹{Math.round(getTotalCartAmount() * 0.1)}</span>
                        </div>
                        <hr />
                        <div className="summary-item total">
                            <span>Total Amount:</span>
                            <span>₹{Math.round(getTotalCartAmount() * 1.1)}</span>
                        </div>
                    </div>

                    <button 
                        type="submit" 
                        disabled={!isFormValid}
                        className="payment-submit-btn"
                    >
                        Complete Payment
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Payment;
