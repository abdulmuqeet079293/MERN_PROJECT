import React, { useState } from 'react';
import Signup from './Signup';
import toast from 'react-hot-toast';
import '../../App.css';

const Login = ({ onLogin }) => {
  const [showSignup, setShowSignup] = useState(false);
  const [loginIdentifier, setLoginIdentifier] = useState('');
  const [password, setPassword] = useState('');

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    if (!loginIdentifier || !password) {
      return toast.error("Please enter your credentials.");
    }
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ loginIdentifier, password }),
      });
      const data = await res.json();
      if (res.ok) {
        toast.success("Login successful!");
        // Pass the user data (including token) to the parent App component
        onLogin(data);
      } else {
        toast.error(data.message || 'Login failed.');
      }
    } catch (error) {
      toast.error('An error occurred during login.');
    }
  };

  if (showSignup) {
    return <Signup onLogin={onLogin} backToLogin={() => setShowSignup(false)} />;
  }

  return (
    <div className="login-split-page">
      <div className="login-branding">
        <img src="/images/logo.png" alt="QuickBite Logo" className="login-logo-large" />
        <h1 className="branding-title">Welcome to QuickBite</h1>
        <p className="branding-tagline">Your favorite food, delivered fast.</p>
      </div>
      <div className="login-form-panel">
        <div className="auth-container">
          <h2>Welcome Back</h2>
          <form onSubmit={handleLoginSubmit} className="login-form">
            <input 
              type="text" 
              className="login-input"
              placeholder="Mobile or Gmail Address"
              value={loginIdentifier}
              onChange={(e) => setLoginIdentifier(e.target.value)}
            />
            <input 
              type="password" 
              className="login-input"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button type="submit" className="login-btn">Login</button>
          </form>
          <p className="auth-switch">
            Don't have an account?{' '}
            <span onClick={() => setShowSignup(true)}>Sign Up</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;

