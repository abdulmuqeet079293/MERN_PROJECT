import React from 'react';
import { useCart } from '../../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';
import { FaPlus, FaMinus, FaTrash } from 'react-icons/fa';
import '../../App.css';
const Cart = () => {
  const { cartItems, addItemToCart, decreaseItem, removeItemFromCart } = useCart();
  const navigate = useNavigate();

  const totalPrice = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  const handleCheckout = () => {
    navigate('/checkout');
  };

  return (
    <div className="page-container cart-page">
      <h1>Your Order</h1>
      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <p>Your cart is empty.</p>
          <Link to="/" className="btn-primary">Start Ordering</Link>
        </div>
      ) : (
        <>
          <div className="cart-items-list">
            {cartItems.map(item => (
              <div key={item.cartId} className="cart-item">
                <img src={item.imageUrl} alt={item.name} className="cart-item-image" />
                <div className="cart-item-details">
                  <h4>{item.name}</h4>
                  <p className="cart-item-restaurant">from {item.restaurant}</p>
                </div>
                <div className="cart-item-actions">
                  <button onClick={() => decreaseItem(item)}><FaMinus /></button>
                  <span>{item.quantity}</span>
                  <button onClick={() => addItemToCart(item)}><FaPlus /></button>
                </div>
                <div className="cart-item-price">₹{item.price * item.quantity}</div>
                <button className="cart-item-remove" onClick={() => removeItemFromCart(item)}>
                  <FaTrash />
                </button>
              </div>
            ))}
          </div>
          <div className="cart-summary">
            <div className="cart-total">
              <strong>Total:</strong>
              <strong>₹{totalPrice}</strong>
            </div>
            <button className="buy-now-btn" onClick={handleCheckout}>
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;

