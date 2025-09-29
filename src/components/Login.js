import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

const Login = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // For demo purposes, accept any valid email/password
      const userData = {
        id: 1,
        name: formData.email.split('@')[0],
        email: formData.email,
        role: 'user'
      };
      
      if (onLogin) {
        onLogin(userData);
      }
      
      navigate('/dashboard');
    } catch (error) {
      console.error('Login error:', error);
      setErrors({ submit: 'Login failed. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = () => {
    setFormData({
      email: 'demo@supportdesk.com',
      password: 'demo123',
      rememberMe: false
    });
  };

  return (
    <div className="login-container">
      <div className="login-background">
        <div className="login-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
          <div className="floating-elements">
            <div className="floating-element element-1">📧</div>
            <div className="floating-element element-2">🎫</div>
            <div className="floating-element element-3">💬</div>
            <div className="floating-element element-4">📋</div>
            <div className="floating-element element-5">🔧</div>
          </div>
        </div>
      </div>
      
      <div className="login-content">
        <div className="login-card">
          <div className="login-header">
            <div className="login-logo">
              <div className="logo-icon">🎯</div>
              <h1 className="logo-text">SupportDesk</h1>
            </div>
            <p className="login-subtitle">Welcome back! Please sign in to your account</p>
          </div>

          <form onSubmit={handleSubmit} className="login-form">
            {errors.submit && (
              <div className="error-banner">
                <span className="error-icon">⚠️</span>
                {errors.submit}
              </div>
            )}

            <div className="form-group">
              <label htmlFor="email" className="form-label">
                <span className="label-icon">✉️</span>
                Email Address
              </label>
              <div className="input-wrapper">
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`form-input ${errors.email ? 'input-error' : ''}`}
                  placeholder="Enter your email address"
                  autoComplete="email"
                />
                {errors.email && (
                  <div className="field-error">
                    <span className="error-icon">⚠️</span>
                    {errors.email}
                  </div>
                )}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="password" className="form-label">
                <span className="label-icon">🔒</span>
                Password
              </label>
              <div className="input-wrapper">
                <div className="password-input">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className={`form-input ${errors.password ? 'input-error' : ''}`}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="password-toggle"
                    title={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? '👁️' : '👁️‍🗨️'}
                  </button>
                </div>
                {errors.password && (
                  <div className="field-error">
                    <span className="error-icon">⚠️</span>
                    {errors.password}
                  </div>
                )}
              </div>
            </div>

            <div className="form-options">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleChange}
                  className="checkbox-input"
                />
                <span className="checkbox-custom"></span>
                <span className="checkbox-text">Remember me</span>
              </label>
              
              <a href="#forgot" className="forgot-password">
                Forgot Password?
              </a>
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`login-button ${loading ? 'loading' : ''}`}
            >
              {loading ? (
                <>
                  <span className="loading-spinner"></span>
                  Signing In...
                </>
              ) : (
                <>
                  <span className="button-icon">🚀</span>
                  Sign In
                </>
              )}
            </button>

            <div className="divider">
              <span className="divider-text">Or try demo</span>
            </div>

            <button
              type="button"
              onClick={handleDemoLogin}
              className="demo-button"
            >
              <span className="button-icon">🎮</span>
              Use Demo Account
            </button>
          </form>

          <div className="login-footer">
            <p className="signup-text">
              Don't have an account? 
              <a href="#signup" className="signup-link">
                Sign up here
              </a>
            </p>
          </div>
        </div>

        <div className="login-info">
          <div className="info-card">
            <div className="info-icon">🎫</div>
            <h3>Ticket Management</h3>
            <p>Efficiently manage and track all your support requests</p>
          </div>
          
          <div className="info-card">
            <div className="info-icon">📊</div>
            <h3>Analytics Dashboard</h3>
            <p>Get insights into your support performance and metrics</p>
          </div>
          
          <div className="info-card">
            <div className="info-icon">⚡</div>
            <h3>Real-time Updates</h3>
            <p>Stay updated with instant notifications and status changes</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;