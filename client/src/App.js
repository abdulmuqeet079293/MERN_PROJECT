import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { FiShoppingCart } from 'react-icons/fi';
import { useCart } from './context/CartContext';

import HomePage from './pages/HomePage';
import FoodPage from './pages/FoodPage';
import DrinksPage from './pages/DrinksPage';
import SweetsPage from './pages/SweetsPage';
import Login from './components/Auth/Login';
import Cart from './components/Cart/Cart';
import CheckoutPage from './pages/CheckoutPage';
import Signup from './components/Auth/Signup';
import './App.css';

const PublicRoute = ({ children, isLoggedIn }) => {
  return isLoggedIn ? <Navigate to="/" /> : children;
};

const PrivateRoute = ({ children, isLoggedIn }) => {
  return isLoggedIn ? children : <Navigate to="/login" />;
};


function App() {
  const [userInfo, setUserInfo] = useState(null);
  const { cartItems } = useCart();

  useEffect(() => {
    // Check for user info in local storage when the app loads
    const storedUserInfo = localStorage.getItem('userInfo');
    if (storedUserInfo) {
      setUserInfo(JSON.parse(storedUserInfo));
    }
  }, []);

  const cartItemCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  // This function is called on successful login/signup
  const handleLogin = (data) => {
    localStorage.setItem('userInfo', JSON.stringify(data));
    setUserInfo(data);
  };
  
  // This function is called when the logout button is clicked
  const handleLogout = () => {
    localStorage.removeItem('userInfo');
    setUserInfo(null);
  };

  const isLoggedIn = !!userInfo;

  return (
    <Router>
      <Toaster position="bottom-center" toastOptions={{ style: { background: '#333', color: '#fff' } }} />
      {isLoggedIn && (
        <header className="app-header">
           <Link to="/" className="header-logo-link">
            <img src="/images/logo.png" alt="QuickBite Logo" className="header-logo-img"/>
            <span className="header-logo-text">QuickBite</span>
          </Link>
          <nav>
            <Link to="/food">Food</Link>
            <Link to="/drinks">Drinks</Link>
            <Link to="/sweets">Sweets</Link>
          </nav>
          <div className="header-right">
            <Link to="/cart" className="cart-link">
              <FiShoppingCart size={20} />
              <span>({cartItemCount})</span>
            </Link>
            <button onClick={handleLogout} className="logout-btn">Logout</button>
          </div>
        </header>
      )}
      <main>
        <Routes>
          <Route path="/login" element={<PublicRoute isLoggedIn={isLoggedIn}><Login onLogin={handleLogin} /></PublicRoute>} />
          <Route path="/signup" element={<PublicRoute isLoggedIn={isLoggedIn}><Signup onLogin={handleLogin} /></PublicRoute>} />
          
          <Route path="/" element={<PrivateRoute isLoggedIn={isLoggedIn}><HomePage /></PrivateRoute>} />
          <Route path="/food" element={<PrivateRoute isLoggedIn={isLoggedIn}><FoodPage /></PrivateRoute>} />
          <Route path="/drinks" element={<PrivateRoute isLoggedIn={isLoggedIn}><DrinksPage /></PrivateRoute>} />
          <Route path="/sweets" element={<PrivateRoute isLoggedIn={isLoggedIn}><SweetsPage /></PrivateRoute>} />
          <Route path="/cart" element={<PrivateRoute isLoggedIn={isLoggedIn}><Cart /></PrivateRoute>} />
          <Route path="/checkout" element={<PrivateRoute isLoggedIn={isLoggedIn}><CheckoutPage /></PrivateRoute>} />
          
          <Route path="*" element={<Navigate to={isLoggedIn ? "/" : "/login"} />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;

