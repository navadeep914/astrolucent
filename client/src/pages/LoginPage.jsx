import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import './AuthPage.css';

const LoginPage = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('/api/auth/login', formData);

      // CRITICAL: Save the token to the browser's localStorage
      localStorage.setItem('userToken', response.data.token);

      toast.success('Logged in successfully!');
      navigate('/'); // Redirect to homepage
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="auth-container">
      <h1 className="auth-title">Login</h1>
      <form onSubmit={handleSubmit} className="auth-form">
        <div className="input-group">
          <label className="input-label">Email</label>
          <input type="email" name="email" onChange={handleChange} className="auth-input" required />
        </div>
        <div className="input-group">
          <label className="input-label">Password</label>
          <input type="password" name="password" onChange={handleChange} className="auth-input" required />
        </div>
        <button type="submit" className="auth-button">Login</button>
      </form>
      <p className="auth-switch-link">
        Don't have an account? <Link to="/register">Register</Link>
      </p>
    </div>
  );
};

export default LoginPage;