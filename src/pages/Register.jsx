import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  User, Calendar, Users, Phone, Mail, School,
  MapPin, ArrowLeft, CheckCircle, AlertCircle, Zap
} from 'lucide-react';
import { GOOGLE_APPS_SCRIPT_URL, GENDER_OPTIONS, KERALA_PLACES } from '../constants/config';
import './Register.css';

const INITIAL_FORM = {
  name: '',
  age: '',
  gender: '',
  phone: '',
  email: '',
  school: '',
  place: '',
};

const VALIDATION_RULES = {
  name: v => v.trim().length >= 2 ? '' : 'Full name must be at least 2 characters',
  age: v => {
    const n = Number(v);
    return n >= 10 && n <= 25 ? '' : 'Age must be between 10 and 25';
  },
  gender: v => v ? '' : 'Please select a gender',
  phone: v => /^[6-9]\d{9}$/.test(v.replace(/\s/g, '')) ? '' : 'Enter a valid 10-digit Indian phone number',
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Enter a valid email address',
  school: v => v.trim().length >= 2 ? '' : 'School/College name is required',
  place: v => v ? '' : 'Please select your place',
};

export default function Register() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState('');

  const validate = (field, value) => {
    return VALIDATION_RULES[field] ? VALIDATION_RULES[field](value) : '';
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (touched[name]) {
      setErrors(prev => ({ ...prev, [name]: validate(name, value) }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    setErrors(prev => ({ ...prev, [name]: validate(name, value) }));
  };

  const validateAll = () => {
    const newErrors = {};
    let valid = true;
    Object.keys(INITIAL_FORM).forEach(field => {
      const err = validate(field, form[field]);
      if (err) { newErrors[field] = err; valid = false; }
    });
    setErrors(newErrors);
    setTouched(Object.keys(INITIAL_FORM).reduce((acc, k) => ({ ...acc, [k]: true }), {}));
    return valid;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateAll()) return;

    setStatus('loading');
    setErrorMsg('');

    const payload = {
      name: form.name.trim(),
      age: form.age,
      gender: form.gender,
      phone: form.phone.trim(),
      email: form.email.trim().toLowerCase(),
      school: form.school.trim(),
      place: form.place,
    };

    try {
      const response = await fetch(GOOGLE_APPS_SCRIPT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        mode: 'no-cors',
      });

      // no-cors mode means we can't read response, treat as success
      setStatus('success');
      setForm(INITIAL_FORM);
      setTouched({});
      setErrors({});
    } catch (err) {
      setStatus('error');
      setErrorMsg('Network error. Please check your connection and try again.');
    }
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setTouched({});
    setStatus('idle');
  };

  if (status === 'success') {
    return (
      <div className="register-page">
        <div className="register-success-container">
          <div className="success-card">
            <div className="success-icon">
              <CheckCircle size={64} />
            </div>
            <h1 className="success-title">Registration Successful! 🎉</h1>
            <p className="success-message">
              Welcome to <strong>TeenSpace Thrissur District!</strong>
              <br />
              Your registration has been received. We'll contact you soon with further details.
            </p>
            <div className="success-actions">
              <button onClick={handleReset} className="btn-primary">
                Register Another
              </button>
              <Link to="/" className="btn-outline">
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="register-page">
      {/* Background */}
      <div className="register-bg">
        <div className="reg-orb reg-orb-1" />
        <div className="reg-orb reg-orb-2" />
      </div>

      <div className="register-container">
        {/* Back Link */}
        <Link to="/" className="back-link">
          <ArrowLeft size={18} />
          Back to Home
        </Link>

        <div className="register-card">
          {/* Header */}
          <div className="register-header">
            <div className="register-logo">
              <Zap size={28} />
            </div>
            <h1 className="register-title">Join TeenSpace</h1>
            <p className="register-subtitle">
              Be part of Thrissur's most exciting youth community
            </p>
          </div>

          {/* Error Banner */}
          {status === 'error' && (
            <div className="alert alert-error">
              <AlertCircle size={18} />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-grid">

              {/* Full Name */}
              <div className="form-group">
                <label className="form-label" htmlFor="reg-name">
                  <User size={14} />
                  Full Name <span className="required">*</span>
                </label>
                <input
                  id="reg-name"
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Enter your full name"
                  className={`form-input ${errors.name ? 'error' : ''}`}
                  autoComplete="name"
                />
                {errors.name && <span className="form-error"><AlertCircle size={12} />{errors.name}</span>}
              </div>

              {/* Age */}
              <div className="form-group">
                <label className="form-label" htmlFor="reg-age">
                  <Calendar size={14} />
                  Age <span className="required">*</span>
                </label>
                <input
                  id="reg-age"
                  type="number"
                  name="age"
                  value={form.age}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Your age (10-25)"
                  min="10"
                  max="25"
                  className={`form-input ${errors.age ? 'error' : ''}`}
                />
                {errors.age && <span className="form-error"><AlertCircle size={12} />{errors.age}</span>}
              </div>

              {/* Gender */}
              <div className="form-group">
                <label className="form-label" htmlFor="reg-gender">
                  <Users size={14} />
                  Gender <span className="required">*</span>
                </label>
                <select
                  id="reg-gender"
                  name="gender"
                  value={form.gender}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`form-select ${errors.gender ? 'error' : ''}`}
                >
                  <option value="">Select gender</option>
                  {GENDER_OPTIONS.map(g => (
                    <option key={g} value={g}>{g}</option>
                  ))}
                </select>
                {errors.gender && <span className="form-error"><AlertCircle size={12} />{errors.gender}</span>}
              </div>

              {/* Phone */}
              <div className="form-group">
                <label className="form-label" htmlFor="reg-phone">
                  <Phone size={14} />
                  Phone Number <span className="required">*</span>
                </label>
                <input
                  id="reg-phone"
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="10-digit mobile number"
                  maxLength={10}
                  className={`form-input ${errors.phone ? 'error' : ''}`}
                  autoComplete="tel"
                />
                {errors.phone && <span className="form-error"><AlertCircle size={12} />{errors.phone}</span>}
              </div>

              {/* Email — full width */}
              <div className="form-group form-group-full">
                <label className="form-label" htmlFor="reg-email">
                  <Mail size={14} />
                  Email Address <span className="required">*</span>
                </label>
                <input
                  id="reg-email"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="your@email.com"
                  className={`form-input ${errors.email ? 'error' : ''}`}
                  autoComplete="email"
                />
                {errors.email && <span className="form-error"><AlertCircle size={12} />{errors.email}</span>}
              </div>

              {/* School / College — full width */}
              <div className="form-group form-group-full">
                <label className="form-label" htmlFor="reg-school">
                  <School size={14} />
                  School / College <span className="required">*</span>
                </label>
                <input
                  id="reg-school"
                  type="text"
                  name="school"
                  value={form.school}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Name of your school or college"
                  className={`form-input ${errors.school ? 'error' : ''}`}
                />
                {errors.school && <span className="form-error"><AlertCircle size={12} />{errors.school}</span>}
              </div>

              {/* Place */}
              <div className="form-group form-group-full">
                <label className="form-label" htmlFor="reg-place">
                  <MapPin size={14} />
                  Place <span className="required">*</span>
                </label>
                <select
                  id="reg-place"
                  name="place"
                  value={form.place}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`form-select ${errors.place ? 'error' : ''}`}
                >
                  <option value="">Select your place</option>
                  {KERALA_PLACES.map(p => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
                {errors.place && <span className="form-error"><AlertCircle size={12} />{errors.place}</span>}
              </div>

            </div>

            {/* Submit */}
            <button
              type="submit"
              className="btn-primary register-submit-btn"
              disabled={status === 'loading'}
              id="register-submit-btn"
            >
              {status === 'loading' ? (
                <>
                  <span className="spinner" />
                  Submitting...
                </>
              ) : (
                <>
                  <Zap size={18} />
                  Register Now
                </>
              )}
            </button>

            <p className="register-note">
              * All fields are required. Your information is safe and will only be used for TeenSpace activities.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
