import React, { useState } from 'react';
import toast from 'react-hot-toast';
import '../../App.css';

const Signup = ({ onLogin, backToLogin }) => {
  const [formData, setFormData] = useState({ name: '', email: '', mobile: '', password: '' });

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.mobile || !formData.password) {
      return toast.error('Please fill out all fields.');
    }
    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (res.ok) {
        toast.success('Sign up complete!');
        // Pass the new user data (including token) to the parent App component
        onLogin(data);
      } else {
        toast.error(data.message || 'Signup failed.');
      }
    } catch (error) {
      toast.error('An error occurred during signup.');
    }
  };

  return (
    <div className="login-split-page">
      <div className="login-branding">
        <img src="https://placehold.co/200x200/00f5c3/1a1a1d?text=QB" alt="QuickBite Logo" className="login-logo-large" />
        <h1 className="branding-title">Join QuickBite</h1>
        <p className="branding-tagline">The fastest way to get your favorite meals.</p>
      </div>
      <div className="login-form-panel">
        <div className="auth-container">
          <h2>Create Account</h2>
          <form onSubmit={handleSubmit} className="signup-form">
            <input type="text" name="name" placeholder="Full Name" onChange={handleChange} required />
            <input type="email" name="email" placeholder="Gmail Address" onChange={handleChange} required />
            <input type="tel" name="mobile" placeholder="Mobile Number" onChange={handleChange} required />
            <input type="password" name="password" placeholder="Password" onChange={handleChange} required />
            <button type="submit">Create Account</button>
          </form>
          <p className="auth-switch">
            Already have an account? <span onClick={backToLogin}>Login</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;

