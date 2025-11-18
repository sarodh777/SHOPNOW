import React, { useContext, useState } from 'react';
import './CartItems.css';
import { ShopContext } from '../../Context/ShopContext';
import remove_icon from '../Assets/cart_cross_icon.png';
import Payment from '../Payment/Payment';

const CartItems = () => {
    const { all_product, cartItems, removeFromCart, getTotalCartAmount, paymentStatus, clearPaymentStatus } = useContext(ShopContext);
    const [showPayment, setShowPayment] = useState(false);
    const totalAmount = getTotalCartAmount();

    const handleCheckout = () => {
        setShowPayment(true);
    };

    return (
        <div className='cartitems'>
            {showPayment && <Payment onClose={() => setShowPayment(false)} />}
            
            <div className="cartitems-format-main">
                <p>Products</p>
                <p>Title</p>
                <p>Price</p>
                <p>Quantity</p>
                <p>Total</p>
                <p>Remove</p>
            </div>
            <hr />

            {all_product.map((e) => {
                if (cartItems[e.id] > 0) {
                    return (
                        <div key={e.id}>
                            <div className="cartitems-format cartitems-format-main">
                                <img src={e.image} alt={e.name} className='carticon-product-icon' />
                                <p>{e.name}</p>
                                <p>₹{e.new_price}</p>
                                <button className='cartitems-quantity' type="button" aria-label={`Quantity: ${cartItems[e.id]} items`}>
                                    {cartItems[e.id]}
                                </button>
                                <p>₹{e.new_price * cartItems[e.id]}</p>
                                <img 
                                    className='cartitems-remove-icon' 
                                    src={remove_icon} 
                                    onClick={() => {removeFromCart(e.id)}} 
                                    alt={`Remove ${e.name} from cart`}
                                    role="button"
                                    tabIndex="0"
                                    onKeyPress={(e) => {
                                        if (e.key === 'Enter' || e.key === ' ') {
                                            removeFromCart(e.id);
                                        }
                                    }}
                                />
                            </div>
                            <hr />
                        </div>
                    );
                }
                return null;
            })}

            <div className="cartitems-down">
                <div className="cartitems-total">
                    <h1>Cart Totals</h1>
                    <div>
                        <div className="cartitems-total-item">
                            <p>Subtotal</p>
                            <p>₹{totalAmount}</p>
                        </div>
                        <hr />
                        {/* ... (remaining total display) */}
                    </div>
                    
                    {paymentStatus && (
                        <div className={`payment-status payment-status-${paymentStatus}`} role="alert">
                            {paymentStatus === 'pending' && <p>⏳ Processing payment...</p>}
                            {paymentStatus === 'completed' && <p>✅ Payment successful! Order confirmed.</p>}
                            {paymentStatus === 'failed' && (
                                <div>
                                    <p>❌ Payment failed. Please try again.</p>
                                    <button type="button" onClick={clearPaymentStatus} className="retry-btn">Dismiss</button>
                                </div>
                            )}
                        </div>
                    )}

                    <button 
                        type="button" 
                        aria-label="Proceed to checkout"
                        onClick={handleCheckout}
                        disabled={totalAmount === 0}
                        className="checkout-btn"
                    >
                        PROCEED TO CHECKOUT
                    </button>
                </div>
                
                <div className="cartitems-promocode">
                    <p>If you have a promo code, Enter it here</p>
                    <div className="cartitems-promobox">
                        <input type="text" placeholder='promo code' aria-label="Enter promo code" />
                        <button type="button" aria-label="Apply promo code">Submit</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CartItems;