import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Lock, ArrowRight, Mail, AlertCircle, CheckCircle, Briefcase, Plane, ArrowLeft } from 'lucide-react';
import { loginUser, registerUser } from '../services/api';
import { AuthContext } from '../context/AuthContext';
import './SignIn.css';

const SignIn = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  // Role selection state: null = show role picker, 'USER' or 'BUSINESS_PARTNER'
  const [selectedRole, setSelectedRole] = useState(null);
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '', phone: '' });
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRoleSelect = (role) => {
    setSelectedRole(role);
    setError(null);
    setSuccess(null);
  };

  const handleBackToRoleSelect = () => {
    setSelectedRole(null);
    setError(null);
    setSuccess(null);
    setFormData({ name: '', email: '', password: '', phone: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setIsLoading(true);

    try {
      if (isLogin) {
        const result = await loginUser({ email: formData.email, password: formData.password });
        setSuccess('Logged in successfully!');
        if (result && result.user) {
          login(result.user, result.token, {
            verificationStatus: result.verificationStatus,
            businessProfileId: result.businessProfileId,
            businessType: result.businessType
          });

          // Route based on role and status
          setTimeout(() => {
            if (result.user.role === 'BUSINESS_PARTNER') {
              if (result.verificationStatus === 'APPROVED') {
                navigate('/business/dashboard');
              } else if (result.verificationStatus === 'NO_PROFILE') {
                navigate('/business/register');
              } else {
                navigate('/business/pending');
              }
            } else if (result.user.role === 'ADMIN') {
              navigate('/admin');
            } else {
              navigate('/');
            }
          }, 500);
        }
      } else {
        // Sign up
        const userData = {
          name: formData.name,
          email: formData.email,
          password: formData.password,
          role: selectedRole
        };
        if (formData.phone) userData.phone = formData.phone;

        const result = await registerUser(userData);

        if (selectedRole === 'BUSINESS_PARTNER') {
          setSuccess('Account created! Please log in to complete your business registration.');
          // Auto-switch to login
          setTimeout(() => {
            setIsLogin(true);
            setSuccess('Now log in to register your business.');
          }, 1500);
        } else {
          setSuccess('Account created successfully! You can now log in.');
          setIsLogin(true);
        }
      }
    } catch (err) {
      setError(err.message || 'An error occurred during authentication.');
    } finally {
      setIsLoading(false);
    }
  };

  // ===== ROLE SELECTION SCREEN =====
  if (selectedRole === null) {
    return (
      <section className="signin-section">
        <div className="signin-container glass-panel animate-fade-in" style={{ maxWidth: '560px' }}>
          <div className="signin-header">
            <h2 className="signin-title">Welcome to <span className="text-gradient">Tripwiser</span></h2>
            <p className="signin-subtitle">How would you like to continue?</p>
          </div>

          <div className="role-selection-grid">
            <button
              className="role-card glass-panel"
              onClick={() => handleRoleSelect('USER')}
              id="role-traveler"
            >
              <div className="role-icon-wrapper traveler-icon">
                <Plane size={32} />
              </div>
              <h3>Traveler</h3>
              <p>Book hotels, restaurants, travel packages and explore amazing destinations.</p>
              <span className="role-cta">
                Continue as Traveler <ArrowRight size={16} />
              </span>
            </button>

            <button
              className="role-card glass-panel"
              onClick={() => handleRoleSelect('BUSINESS_PARTNER')}
              id="role-business"
            >
              <div className="role-icon-wrapper business-icon">
                <Briefcase size={32} />
              </div>
              <h3>Business Partner</h3>
              <p>List your hotel, restaurant, travel agency or tour services on Tripwiser.</p>
              <span className="role-cta">
                Continue as Partner <ArrowRight size={16} />
              </span>
            </button>
          </div>
        </div>
      </section>
    );
  }

  // ===== LOGIN / REGISTER FORM =====
  return (
    <section className="signin-section">
      <div className="signin-container glass-panel animate-fade-in">
        {/* Back to role selection */}
        <button className="back-to-role" onClick={handleBackToRoleSelect}>
          <ArrowLeft size={16} /> Change Role
        </button>

        {/* Role badge */}
        <div className="role-badge-display">
          {selectedRole === 'USER' ? (
            <span className="role-badge-tag traveler"><Plane size={14} /> Traveler</span>
          ) : (
            <span className="role-badge-tag business"><Briefcase size={14} /> Business Partner</span>
          )}
        </div>

        <div className="signin-header">
          <h2 className="signin-title">
            {isLogin ? 'Welcome Back' : 'Create Account'}
          </h2>
          <p className="signin-subtitle">
            {isLogin
              ? (selectedRole === 'BUSINESS_PARTNER'
                ? 'Log in to manage your business on Tripwiser.'
                : 'Enter your details to access your premium itinerary.')
              : (selectedRole === 'BUSINESS_PARTNER'
                ? 'Create your account to start registering your business.'
                : 'Sign up to unlock exclusive luxury travel features.')}
          </p>
        </div>

        {error && (
          <div className="error-message" style={{ background: 'rgba(239, 68, 68, 0.2)', padding: '10px', borderRadius: '8px', color: '#fca5a5', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
            <AlertCircle size={18} /> {error}
          </div>
        )}

        {success && (
          <div className="success-message" style={{ background: 'rgba(16, 185, 129, 0.2)', padding: '10px', borderRadius: '8px', color: '#6ee7b7', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
            <CheckCircle size={18} /> {success}
          </div>
        )}

        <form className="signin-form" onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="form-group">
              <label>Full Name</label>
              <div className="input-with-icon">
                <User size={18} className="input-icon" />
                <input type="text" name="name" value={formData.name} onChange={handleInputChange} placeholder="John Doe" required={!isLogin} className="form-input" />
              </div>
            </div>
          )}

          <div className="form-group">
            <label>Email Address</label>
            <div className="input-with-icon">
              <Mail size={18} className="input-icon" />
              <input type="email" name="email" value={formData.email} onChange={handleInputChange} placeholder="hello@tripwiser.com" required className="form-input" />
            </div>
          </div>

          {!isLogin && selectedRole === 'BUSINESS_PARTNER' && (
            <div className="form-group">
              <label>Phone Number</label>
              <div className="input-with-icon">
                <User size={18} className="input-icon" />
                <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} placeholder="+91 9876543210" className="form-input" />
              </div>
            </div>
          )}

          <div className="form-group">
            <label>Password</label>
            <div className="input-with-icon">
              <Lock size={18} className="input-icon" />
              <input type="password" name="password" value={formData.password} onChange={handleInputChange} placeholder="••••••••" required className="form-input" />
            </div>
            {isLogin && <a href="#" className="forgot-password">Forgot password?</a>}
          </div>

          <button type="submit" className="btn-primary w-full mt-4" disabled={isLoading}>
            {isLoading ? 'Processing...' : (isLogin ? 'Sign In' : 'Create Account')} <ArrowRight size={18} />
          </button>
        </form>

        <p className="toggle-auth">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <span className="toggle-link text-gradient" onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? 'Sign up' : 'Log in'}
          </span>
        </p>
      </div>
    </section>
  );
};

export default SignIn;
