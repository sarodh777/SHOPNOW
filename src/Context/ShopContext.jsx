import React, { createContext, useState } from 'react';
import all_product from '../Components/Assets/all_product'; 

export const ShopContext = createContext(null);

const getDefaultCart = () => {
    let cart = {};
    for (let i = 0; i < all_product.length + 1; i++) {
        cart[i] = 0;
    }
    return cart;
};

const ShopContextProvider = (props) => {
    const [cartItems, setCartItems] = useState(getDefaultCart());
    const [paymentStatus, setPaymentStatus] = useState(null); // 'pending', 'completed', 'failed'
    const [paymentMethod, setPaymentMethod] = useState('card'); // 'card', 'upi', 'wallet', 'bank'
    const [orderHistory, setOrderHistory] = useState([]);
    const [currentOrder, setCurrentOrder] = useState(null);
    const [shippingInfo, setShippingInfo] = useState({
        name: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        zipcode: ''
    });

    const addToCart = (itemId) => {
        setCartItems((prev) => ({ 
            ...prev, 
            [itemId]: prev[itemId] + 1 
        }));
    };

    const removeFromCart = (itemId) => {
        setCartItems((prev) => ({ 
            ...prev, 
            [itemId]: prev[itemId] - 1 
        }));
    };
    
    const getTotalCartAmount = () => {
        let totalAmount = 0;
        for (const itemId in cartItems) {
            if (cartItems[itemId] > 0) {
                let itemInfo = all_product.find((product) => product.id === Number(itemId));
                if (itemInfo) {
                    totalAmount += itemInfo.new_price * cartItems[itemId];
                }
            }
        }
        return totalAmount;
    };
    
    const getTotalCartItems = () => {
        let totalItem = 0;
        for (const itemId in cartItems) {
            if (cartItems[itemId] > 0) {
                totalItem += cartItems[itemId];
            }
        }
        return totalItem;
    }

    const processPayment = (amount) => {
        setPaymentStatus('pending');
        // Simulate payment processing
        setTimeout(() => {
            const isSuccess = Math.random() > 0.2; // 80% success rate
            if (isSuccess) {
                setPaymentStatus('completed');
                // Generate order with invoice
                const orderItems = [];
                for (const itemId in cartItems) {
                    if (cartItems[itemId] > 0) {
                        let itemInfo = all_product.find((product) => product.id === Number(itemId));
                        if (itemInfo) {
                            orderItems.push({
                                ...itemInfo,
                                quantity: cartItems[itemId],
                                subtotal: itemInfo.new_price * cartItems[itemId]
                            });
                        }
                    }
                }

                const order = {
                    id: `ORD-${Date.now()}`,
                    items: orderItems,
                    amount: amount,
                    date: new Date().toLocaleDateString(),
                    time: new Date().toLocaleTimeString(),
                    status: 'completed',
                    paymentMethod: paymentMethod,
                    shippingInfo: shippingInfo,
                    estimatedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString(),
                    trackingId: `TRK-${Math.random().toString(36).substr(2, 9).toUpperCase()}`
                };
                
                setCurrentOrder(order);
                setOrderHistory([...orderHistory, order]);
                // Clear cart after successful payment
                setCartItems(getDefaultCart());
            } else {
                setPaymentStatus('failed');
            }
        }, 2000);
    };

    const clearPaymentStatus = () => {
        setPaymentStatus(null);
    };

    const updateShippingInfo = (info) => {
        setShippingInfo(info);
    };

    const contextValue = { 
        all_product, 
        cartItems, 
        addToCart, 
        removeFromCart, 
        getTotalCartAmount,
        getTotalCartItems,
        paymentStatus,
        paymentMethod,
        setPaymentMethod,
        orderHistory,
        currentOrder,
        shippingInfo,
        updateShippingInfo,
        processPayment,
        clearPaymentStatus
    };

    return (
        <ShopContext.Provider value={contextValue}>
            {props.children}
        </ShopContext.Provider>
    );
};

export default ShopContextProvider;