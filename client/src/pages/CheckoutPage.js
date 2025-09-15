import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { FaCheckCircle } from 'react-icons/fa';
import '../App.css';
import toast from 'react-hot-toast';

const CheckoutPage = () => {
  const { cartItems, clearCart } = useCart();
  const [orderConfirmed, setOrderConfirmed] = useState(false);

  const totalPrice = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  const placeOrder = async (paymentMethod) => {
    const orderData = {
      orderItems: cartItems.map(item => ({
        name: item.name,
        quantity: item.quantity,
        imageUrl: item.imageUrl,
        price: item.price,
        restaurant: item.restaurant
      })),
      paymentMethod,
      totalPrice,
    };

    try {
      const userInfo = JSON.parse(localStorage.getItem('userInfo'));
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${userInfo.token}`, // Send the user's token for authentication
        },
        body: JSON.stringify(orderData),
      });

      if (res.ok) {
        setOrderConfirmed(true);
        clearCart();
      } else {
        const data = await res.json();
        toast.error(data.message || 'Failed to place order.');
      }
    } catch (error) {
      toast.error('An error occurred while placing the order.');
    }
  };
  
  // If the order is confirmed, show the thank you message
  if (orderConfirmed) {
    return (
      <div className="page-container confirmation-page">
        <div className="confirmation-animation">
          <FaCheckCircle className="checkmark-icon" />
        </div>
        <h1>Thank you for your order!</h1>
        <p>Your food is on its way. We hope you enjoy it!</p>
      </div>
    );
  }

  return (
    <div className="page-container checkout-page">
      <h1>Checkout</h1>
      <div className="order-summary">
        <h2>Your Order Summary</h2>
        <div className="cart-items-list-checkout">
          {cartItems.map(item => (
            <div key={item.cartId} className="cart-item-checkout">
              <span>{item.name} ({item.restaurant}) x {item.quantity}</span>
              <span>₹{item.price * item.quantity}</span>
            </div>
          ))}
        </div>
        <div className="cart-total-checkout">
          <strong>Total:</strong>
          <strong>₹{totalPrice}</strong>
        </div>
      </div>

      <div className="payment-options">
        <h2>Choose a Payment Method</h2>
        <div className="payment-buttons">
          <button className="payment-btn upi-btn" onClick={() => placeOrder('UPI')}>
            Pay with UPI
          </button>
          <button className="payment-btn cod-btn" onClick={() => placeOrder('COD')}>
            Cash on Delivery
          </button>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;

