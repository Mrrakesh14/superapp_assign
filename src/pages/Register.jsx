import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import './Register.css';

const Register = () => {
  const setUser = useStore((s) => s.setUser);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    username: '',
    email: '',
    mobile: '',
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const validators = {
    name: (v) => {
      if (!v.trim()) return 'Name is required.';
      if (!/^[a-zA-Z\s]+$/.test(v.trim())) return 'Name must contain only letters.';
      return '';
    },
    username: (v) => {
      if (!v.trim()) return 'Username is required.';
      if (!/^[a-zA-Z0-9]+$/.test(v.trim())) return 'Username must be alphanumeric with no spaces.';
      return '';
    },
    email: (v) => {
      if (!v.trim()) return 'Email is required.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return 'Enter a valid email address.';
      return '';
    },
    mobile: (v) => {
      if (!v.trim()) return 'Mobile number is required.';
      if (!/^\d{10}$/.test(v)) return 'Mobile must be exactly 10 digits.';
      return '';
    },
  };

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (touched[field]) {
      setErrors((prev) => ({ ...prev, [field]: validators[field](value) }));
    }
  };

  const handleBlur = (field) => () => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({ ...prev, [field]: validators[field](formData[field]) }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const allTouched = { name: true, username: true, email: true, mobile: true };
    setTouched(allTouched);
    const newErrors = {};
    Object.keys(validators).forEach((field) => {
      const err = validators[field](formData[field]);
      if (err) newErrors[field] = err;
    });
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      setUser(formData);
      navigate('/categories');
    }
  };

  return (
    <div className="register-page">
      <div className="register-art">
        <div className="art-content">
          <div className="art-logo">S</div>
          <h1 className="art-title">Super App</h1>
          <p className="art-subtitle">
            Your personalized dashboard for everything that matters.
          </p>
          <div className="art-features">
            {['🌤 Live Weather', '📰 Real-time News', '⏱ Smart Timer', '🎬 Entertainment'].map((f) => (
              <div key={f} className="art-feature-tag">{f}</div>
            ))}
          </div>
        </div>
        <div className="art-orb art-orb-1" />
        <div className="art-orb art-orb-2" />
      </div>

      <div className="register-form-side">
        <div className="register-form-container fade-in">
          <div className="register-header">
            <h2>Create account</h2>
            <p>Set up your profile to personalise your dashboard.</p>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label className="form-label" htmlFor="name">Full Name</label>
              <input
                id="name"
                type="text"
                className={`form-input ${errors.name ? 'error' : ''}`}
                placeholder="e.g. Alex Johnson"
                value={formData.name}
                onChange={handleChange('name')}
                onBlur={handleBlur('name')}
              />
              {errors.name && <span className="error-msg">⚠ {errors.name}</span>}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="username">Username</label>
              <input
                id="username"
                type="text"
                className={`form-input ${errors.username ? 'error' : ''}`}
                placeholder="e.g. alexj99"
                value={formData.username}
                onChange={handleChange('username')}
                onBlur={handleBlur('username')}
              />
              {errors.username && <span className="error-msg">⚠ {errors.username}</span>}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="email">Email Address</label>
              <input
                id="email"
                type="email"
                className={`form-input ${errors.email ? 'error' : ''}`}
                placeholder="e.g. alex@example.com"
                value={formData.email}
                onChange={handleChange('email')}
                onBlur={handleBlur('email')}
              />
              {errors.email && <span className="error-msg">⚠ {errors.email}</span>}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="mobile">Mobile Number</label>
              <input
                id="mobile"
                type="tel"
                className={`form-input ${errors.mobile ? 'error' : ''}`}
                placeholder="10-digit number"
                value={formData.mobile}
                onChange={handleChange('mobile')}
                onBlur={handleBlur('mobile')}
                maxLength={10}
              />
              {errors.mobile && <span className="error-msg">⚠ {errors.mobile}</span>}
            </div>

            <button type="submit" className="btn btn-primary register-submit">
              Continue →
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
