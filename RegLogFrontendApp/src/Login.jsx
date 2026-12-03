import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { loginUser } from './api';
import { Smartphone, Lock, ArrowRight, User, AlertCircle, CheckCircle, Eye, EyeOff, ShieldCheck, Zap, Truck } from 'lucide-react';

export default function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
    setError('');
  };

  const fillDemoAccount = (username, password) => {
    setFormData({
      username,
      password
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!formData.username.trim() || !formData.password) {
      setError('Please provide both username and password.');
      return;
    }

    setLoading(true);

    try {
      await loginUser({
        username: formData.username.trim(),
        password: formData.password
      });

      setSuccess('Login successful! Redirecting to mobile store...');
      setTimeout(() => {
        navigate('/home');
      }, 700);
    } catch (err) {
      const serverMessage = err.response?.data?.message || err.message || 'Invalid username or password. Please check your credentials.';
      setError(serverMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="auth-header">
          <div className="brand-badge">
            <Smartphone size={18} />
            MobiStore E-Commerce
          </div>
          <h1 className="auth-title">Welcome Back</h1>
          <p className="auth-subtitle">Sign in to buy flagship smartphones and track your orders</p>
        </div>

        {/* Feature Badges */}
        <div className="auth-perks">
          <div className="perk-item">
            <Zap size={14} color="#4f46e5" />
            <span>5G Flagships</span>
          </div>
          <div className="perk-item">
            <ShieldCheck size={14} color="#10b981" />
            <span>Official Warranty</span>
          </div>
          <div className="perk-item">
            <Truck size={14} color="#06b6d4" />
            <span>Free Delivery</span>
          </div>
        </div>

        {error && (
          <div className="alert alert-error">
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="alert alert-success">
            <CheckCircle size={18} />
            <span>{success}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Username */}
          <div className="form-group">
            <label className="form-label" htmlFor="username">Username or Email</label>
            <div className="input-container">
              <span className="input-icon"><User size={18} /></span>
              <input
                id="username"
                name="username"
                type="text"
                className="form-input"
                placeholder="Enter registered username"
                required
                value={formData.username}
                onChange={handleChange}
                autoFocus
              />
            </div>
          </div>

          {/* Password */}
          <div className="form-group">
            <label className="form-label" htmlFor="password">Password</label>
            <div className="input-container">
              <span className="input-icon"><Lock size={18} /></span>
              <input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                className="form-input"
                placeholder="Enter your password"
                required
                value={formData.password}
                onChange={handleChange}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                title={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* Quick Demo Credentials */}
          <div className="demo-credentials-box">
            <span style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: 600 }}>Quick Fill Test Account:</span>
            <div style={{ display: 'flex', gap: 8, marginTop: 6, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="demo-pill-btn"
                onClick={() => fillDemoAccount('test_shopper', 'shopper123')}
              >
                shopper: test_shopper
              </button>
              <button
                type="button"
                className="demo-pill-btn"
                onClick={() => fillDemoAccount('ranipatil', 'Rani@2026')}
              >
                shopper: ranipatil
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="btn-primary"
            disabled={loading}
            style={{ marginTop: 16 }}
          >
            {loading ? (
              <>
                <div className="spinner" />
                <span>Verifying with Database...</span>
              </>
            ) : (
              <>
                <span>Sign In to MobiStore</span>
                <ArrowRight size={18} />
              </>
            )}
          </button>
        </form>

        <div className="auth-footer">
          Don't have an account yet?
          <Link to="/signup" className="auth-link">
            Register New Account
          </Link>
        </div>
      </div>
    </div>
  );
}
