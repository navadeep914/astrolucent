import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import './AuthPage.css';

const RegisterPage = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('/api/auth/register', formData);

      // CRITICAL: Save the token to the browser's localStorage
      localStorage.setItem('userToken', response.data.token);

      toast.success('Registered successfully!');
      navigate('/'); // Redirect to homepage
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="auth-container">
      <h1 className="auth-title">Register</h1>
      <form onSubmit={handleSubmit} className="auth-form">
        <div className="input-group">
          <label className="input-label">Email</label>
          <input type="email" name="email" onChange={handleChange} className="auth-input" required />
        </div>
        <div className="input-group">
          <label className="input-label">Password</label>
          <input type="password" name="password" onChange={handleChange} className="auth-input" required />
        </div>
        <button type="submit" className="auth-button">Register</button>
      </form>
      <p className="auth-switch-link">
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </div>
  );
};

export default RegisterPage;