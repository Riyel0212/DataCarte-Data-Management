import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { login, isAuthenticated, error, clearError } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/dashboard';

  useEffect(() => {
    if (isAuthenticated) {
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, navigate, from]);

  useEffect(() => {
    // Clear error when component mounts
    clearError();
  }, []); // Empty dependency array - only run once

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const result = await login(formData);
    
    if (result.success) {
      navigate(from, { replace: true });
    }
    
    setIsSubmitting(false);
  };

  const containerStyles = {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: '20px'
  };

  const formContainerStyles = {
    background: 'white',
    padding: '40px',
    borderRadius: '12px',
    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
    width: '100%',
    maxWidth: '400px'
  };

  const titleStyles = {
    fontSize: '28px',
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: '8px',
    color: '#1f2937'
  };

  const subtitleStyles = {
    textAlign: 'center',
    color: '#6b7280',
    marginBottom: '32px'
  };

  const formStyles = {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
  };

  const inputGroupStyles = {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px'
  };

  const labelStyles = {
    fontSize: '14px',
    fontWeight: '500',
    color: '#374151'
  };

  const inputStyles = {
    padding: '12px 16px',
    border: '2px solid #e5e7eb',
    borderRadius: '8px',
    fontSize: '16px',
    transition: 'border-color 0.2s, box-shadow 0.2s',
    outline: 'none'
  };

  const inputFocusStyles = {
    borderColor: '#667eea',
    boxShadow: '0 0 0 3px rgba(102, 126, 234, 0.1)'
  };

  const buttonStyles = {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    padding: '12px 24px',
    border: 'none',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: isSubmitting ? 'not-allowed' : 'pointer',
    transition: 'transform 0.2s, box-shadow 0.2s',
    opacity: isSubmitting ? 0.7 : 1
  };

  const buttonHoverStyles = {
    transform: 'translateY(-2px)',
    boxShadow: '0 10px 20px rgba(0, 0, 0, 0.1)'
  };

  const errorStyles = {
    background: '#fef2f2',
    border: '1px solid #fecaca',
    color: '#dc2626',
    padding: '12px',
    borderRadius: '6px',
    fontSize: '14px',
    textAlign: 'center'
  };

  const linkStyles = {
    textAlign: 'center',
    marginTop: '24px',
    color: '#6b7280'
  };

  const linkAnchorStyles = {
    color: '#667eea',
    textDecoration: 'none',
    fontWeight: '500'
  };

  return (
    <div style={containerStyles}>
      <div style={formContainerStyles}>
        <div style={titleStyles}>Welcome Back</div>
        <div style={subtitleStyles}>Sign in to your account</div>

        {error && (
          <div style={errorStyles}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={formStyles}>
          <div style={inputGroupStyles}>
            <label htmlFor="email" style={labelStyles}>
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              style={inputStyles}
              onFocus={(e) => Object.assign(e.target.style, inputFocusStyles)}
              onBlur={(e) => Object.assign(e.target.style, inputStyles)}
              required
              disabled={isSubmitting}
            />
          </div>

          <div style={inputGroupStyles}>
            <label htmlFor="password" style={labelStyles}>
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              style={inputStyles}
              onFocus={(e) => Object.assign(e.target.style, inputFocusStyles)}
              onBlur={(e) => Object.assign(e.target.style, inputStyles)}
              required
              disabled={isSubmitting}
            />
          </div>

          <button
            type="submit"
            style={buttonStyles}
            onMouseEnter={(e) => !isSubmitting && Object.assign(e.target.style, buttonHoverStyles)}
            onMouseLeave={(e) => Object.assign(e.target.style, buttonStyles)}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        <div style={linkStyles}>
          Don't have an account?{' '}
          <Link to="/register" style={linkAnchorStyles}>
            Sign up
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;