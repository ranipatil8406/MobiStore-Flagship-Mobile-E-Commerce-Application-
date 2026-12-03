import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from './api';
import { Smartphone, User, Mail, Phone, Lock, Hash, ArrowRight, AlertCircle, CheckCircle, Eye, EyeOff, ShieldCheck } from 'lucide-react';

export default function Signup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    id: '',
    username: '',
    email: '',
    phone: '',
    password: '',
    confirmpassword: ''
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

  const calculatePasswordStrength = (pwd) => {
    if (!pwd) return { score: 0, label: 'None', color: '#cbd5e1' };
    let score = 0;
    if (pwd.length >= 6) score += 1;
    if (pwd.length >= 8) score += 1;
    if (/[A-Z]/.test(pwd)) score += 1;
    if (/[0-9]/.test(pwd)) score += 1;
    if (/[^A-Za-z0-9]/.test(pwd)) score += 1;

    if (score <= 2) return { score: 33, label: 'Weak', color: '#ef4444' };
    if (score <= 4) return { score: 66, label: 'Medium', color: '#f59e0b' };
    return { score: 100, label: 'Strong', color: '#10b981' };
  };

  const strength = calculatePasswordStrength(formData.password);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Client-side validations
    if (!formData.username.trim() || !formData.email.trim() || !formData.phone.trim() || !formData.password) {
      setError('Please fill in all required fields.');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    if (formData.password !== formData.confirmpassword) {
      setError('Passwords do not match. Please verify your password entry.');
      return;
    }

    setLoading(true);

    try {
      const payload = {
        username: formData.username.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        password: formData.password
      };

      if (formData.id && formData.id.trim() !== '') {
        const parsedId = parseInt(formData.id.trim(), 10);
        if (!isNaN(parsedId)) {
          payload.id = parsedId;
        }
      }

      await registerUser(payload);
      setSuccess('Account created in MySQL database successfully! Redirecting to login...');
      setTimeout(() => {
        navigate('/login');
      }, 1400);
    } catch (err) {
      const serverMessage = err.response?.data?.message || err.message || 'Registration failed. The username or email might already exist.';
      setError(serverMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card wide">
        <div className="auth-header">
          <div className="brand-badge">
            <Smartphone size={18} />
            MobiStore Registration
          </div>
          <h1 className="auth-title">Create Customer Account</h1>
          <p className="auth-subtitle">Join MobiStore for official warranty, instant smartphone checkout, and order tracking</p>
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
          {/* Custom Customer ID (Optional) */}
          <div className="form-group">
            <label className="form-label" htmlFor="id">Customer ID (Optional)</label>
            <div className="input-container">
              <span className="input-icon"><Hash size={18} /></span>
              <input
                id="id"
                name="id"
                type="number"
                className="form-input"
                placeholder="e.g. 5001 (or leave blank to auto-generate)"
                value={formData.id}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Username */}
          <div className="form-group">
            <label className="form-label" htmlFor="username">Username *</label>
            <div className="input-container">
              <span className="input-icon"><User size={18} /></span>
              <input
                id="username"
                name="username"
                type="text"
                className="form-input"
                placeholder="Choose a unique username"
                required
                value={formData.username}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Email and Phone */}
          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="email">Email Address *</label>
              <div className="input-container">
                <span className="input-icon"><Mail size={18} /></span>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className="form-input"
                  placeholder="name@domain.com"
                  required
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="phone">Phone Number *</label>
              <div className="input-container">
                <span className="input-icon"><Phone size={18} /></span>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  className="form-input"
                  placeholder="+91 98765 43210"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          {/* Password and Confirm Password */}
          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="password">Password *</label>
              <div className="input-container">
                <span className="input-icon"><Lock size={18} /></span>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  className="form-input"
                  placeholder="Min 6 characters"
                  required
                  value={formData.password}
                  onChange={handleChange}
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="confirmpassword">Confirm Password *</label>
              <div className="input-container">
                <span className="input-icon"><Lock size={18} /></span>
                <input
                  id="confirmpassword"
                  name="confirmpassword"
                  type={showPassword ? 'text' : 'password'}
                  className="form-input"
                  placeholder="Re-enter password"
                  required
                  value={formData.confirmpassword}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          {/* Password strength meter */}
          {formData.password && (
            <div style={{ marginBottom: 18 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: 4 }}>
                <span style={{ color: '#64748b' }}>Password Security:</span>
                <span style={{ fontWeight: 700, color: strength.color }}>{strength.label}</span>
              </div>
              <div style={{ height: 4, width: '100%', background: '#e2e8f0', borderRadius: 2, overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${strength.score}%`, background: strength.color, transition: 'all 0.3s ease' }} />
              </div>
            </div>
          )}

          <button
            type="submit"
            className="btn-primary"
            disabled={loading}
          >
            {loading ? (
              <>
                <div className="spinner" />
                <span>Registering Account in MySQL...</span>
              </>
            ) : (
              <>
                <ShieldCheck size={18} />
                <span>Create MobiStore Account</span>
                <ArrowRight size={18} />
              </>
            )}
          </button>
        </form>

        <div className="auth-footer">
          Already registered?
          <Link to="/login" className="auth-link">
            Log In Here
          </Link>
        </div>
      </div>
    </div>
  );
}
