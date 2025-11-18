import React, { useContext } from 'react';
import './OrderTracking.css';
import { ShopContext } from '../../Context/ShopContext';

const OrderTracking = () => {
    const { currentOrder, orderHistory } = useContext(ShopContext);
    
    const getOrderStatus = (order) => {
        const daysPassed = Math.floor((new Date() - new Date(order.date)) / (1000 * 60 * 60 * 24));
        if (daysPassed === 0) return 'Processing';
        if (daysPassed === 1) return 'Shipped';
        if (daysPassed <= 4) return 'In Transit';
        return 'Delivered';
    };

    const getStatusProgress = (status) => {
        const statuses = ['Processing', 'Shipped', 'In Transit', 'Delivered'];
        return (statuses.indexOf(status) + 1) * 25;
    };

    if (!currentOrder && orderHistory.length === 0) {
        return (
            <div className="order-tracking">
                <div className="no-orders">
                    <p>📦 No orders yet. Start shopping!</p>
                </div>
            </div>
        );
    }

    return (
        <div className="order-tracking">
            {currentOrder && (
                <div className="order-card current-order">
                    <div className="order-header">
                        <h3>📦 Current Order</h3>
                        <span className="order-id">{currentOrder.id}</span>
                    </div>

                    {/* Status Progress */}
                    <div className="status-progress">
                        <div className="progress-bar">
                            <div 
                                className="progress-fill" 
                                style={{ width: `${getStatusProgress(getOrderStatus(currentOrder))}%` }}
                            ></div>
                        </div>
                        <div className="status-steps">
                            <div className={`step ${getOrderStatus(currentOrder) === 'Processing' ? 'active' : ''}`}>
                                <span>📋</span>
                                <p>Processing</p>
                            </div>
                            <div className={`step ${getOrderStatus(currentOrder) === 'Shipped' ? 'active' : ''}`}>
                                <span>📦</span>
                                <p>Shipped</p>
                            </div>
                            <div className={`step ${getOrderStatus(currentOrder) === 'In Transit' ? 'active' : ''}`}>
                                <span>🚚</span>
                                <p>In Transit</p>
                            </div>
                            <div className={`step ${getOrderStatus(currentOrder) === 'Delivered' ? 'active' : ''}`}>
                                <span>✅</span>
                                <p>Delivered</p>
                            </div>
                        </div>
                    </div>

                    {/* Order Details */}
                    <div className="order-details">
                        <div className="detail-row">
                            <label>Order Status:</label>
                            <span className="badge">{getOrderStatus(currentOrder)}</span>
                        </div>
                        <div className="detail-row">
                            <label>Tracking ID:</label>
                            <span>{currentOrder.trackingId}</span>
                        </div>
                        <div className="detail-row">
                            <label>Order Date:</label>
                            <span>{currentOrder.date} {currentOrder.time}</span>
                        </div>
                        <div className="detail-row">
                            <label>Estimated Delivery:</label>
                            <span>{currentOrder.estimatedDelivery}</span>
                        </div>
                        <div className="detail-row">
                            <label>Payment Method:</label>
                            <span>{currentOrder.paymentMethod.toUpperCase()}</span>
                        </div>
                    </div>

                    {/* Shipping Address */}
                    <div className="shipping-info">
                        <h4>📍 Shipping Address</h4>
                        <p>{currentOrder.shippingInfo.name}</p>
                        <p>{currentOrder.shippingInfo.address}</p>
                        <p>{currentOrder.shippingInfo.city}, {currentOrder.shippingInfo.zipcode}</p>
                        <p>Phone: {currentOrder.shippingInfo.phone}</p>
                    </div>

                    {/* Order Items */}
                    <div className="order-items">
                        <h4>📋 Order Items</h4>
                        {currentOrder.items.map((item) => (
                            <div key={item.id} className="item-row">
                                <img src={item.image} alt={item.name} />
                                <div className="item-info">
                                    <p className="item-name">{item.name}</p>
                                    <p className="item-qty">Qty: {item.quantity}</p>
                                </div>
                                <div className="item-price">
                                    <p>₹{item.new_price}</p>
                                    <p className="total">₹{item.subtotal}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Amount */}
                    <div className="order-amount">
                        <div className="amount-row">
                            <span>Subtotal:</span>
                            <span>₹{currentOrder.amount}</span>
                        </div>
                        <div className="amount-row">
                            <span>Tax (10%):</span>
                            <span>₹{Math.round(currentOrder.amount * 0.1)}</span>
                        </div>
                        <div className="amount-row total">
                            <span>Total:</span>
                            <span>₹{Math.round(currentOrder.amount * 1.1)}</span>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="order-actions">
                        <button className="action-btn download">📥 Download Invoice</button>
                        <button className="action-btn contact">📞 Contact Support</button>
                    </div>
                </div>
            )}

            {/* Order History */}
            {orderHistory.length > 0 && (
                <div className="order-history">
                    <h3>📜 Order History</h3>
                    <div className="history-list">
                        {orderHistory.map((order) => (
                            <div key={order.id} className="history-item">
                                <div className="history-header">
                                    <span className="history-id">{order.id}</span>
                                    <span className="history-date">{order.date}</span>
                                    <span className={`history-status ${getOrderStatus(order).toLowerCase()}`}>
                                        {getOrderStatus(order)}
                                    </span>
                                </div>
                                <p className="history-amount">₹{Math.round(order.amount * 1.1)}</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default OrderTracking;
