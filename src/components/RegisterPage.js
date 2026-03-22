import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const RegisterPage = () => {
  const [formData, setFormData] = useState({ 
    name: '', 
    email: '', 
    password: '', 
    confirmPassword: '' 
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    try {
      // Mock registration
      const newUser = {
        id: Date.now().toString(),
        name: formData.name,
        email: formData.email,
        role: 'user'
      };
      const token = `mock-jwt-${Date.now()}`;
      
      login(newUser, token);
      navigate('/');
    } catch (err) {
      setError('Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.formContainer}>
        <h1 style={styles.title}>Create Account</h1>
        <p style={styles.subtitle}>Join us today</p>
        
        {error && <div style={styles.error}>{error}</div>}
        
        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Full Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              style={styles.input}
              required
              disabled={loading}
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="your@email.com"
              style={styles.input}
              required
              disabled={loading}
            />
          </div>
          
          <div style={styles.inputGroup}>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Create a password"
              style={styles.input}
              required
              disabled={loading}
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm your password"
              style={styles.input}
              required
              disabled={loading}
            />
          </div>

          <button type="submit" style={styles.submitBtn} disabled={loading}>
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <div style={styles.links}>
          <Link to="/login" style={styles.link}>
            Already have an account? Sign In
          </Link>
        </div>

        <div style={styles.features}>
          <h4 style={styles.featuresTitle}>Why Register?</h4>
          <ul style={styles.featuresList}>
            <li>✅ Save your cart & wishlist</li>
            <li>✅ Track your orders</li>
            <li>✅ Exclusive discounts</li>
            <li>✅ Faster checkout</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    padding: '20px',
    fontFamily: 'system-ui, -apple-system, sans-serif',
  },
  formContainer: {
    background: 'white',
    padding: '60px 50px',
    borderRadius: '25px',
    boxShadow: '0 25px 80px rgba(0,0,0,0.25)',
    maxWidth: '500px',
    width: '100%',
    position: 'relative',
    overflow: 'hidden',
  },
  title: {
    fontSize: '2.8rem',
    textAlign: 'center',
    marginBottom: '8px',
    color: '#2c3e50',
    fontWeight: '800',
    letterSpacing: '-0.02em',
  },
  subtitle: {
    fontSize: '1.2rem',
    textAlign: 'center',
    marginBottom: '40px',
    color: '#7f8c8d',
    fontWeight: '400',
  },
  error: {
    background: 'linear-gradient(90deg, #ff6b6b, #ee5a52)',
    color: 'white',
    padding: '15px 25px',
    borderRadius: '12px',
    marginBottom: '25px',
    textAlign: 'center',
    fontWeight: '500',
    boxShadow: '0 4px 15px rgba(255,107,107,0.3)',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '25px',
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
  },
  label: {
    marginBottom: '8px',
    fontWeight: '600',
    color: '#34495e',
    fontSize: '0.95rem',
    letterSpacing: '0.5px',
  },
  input: {
    padding: '18px 22px',
    border: '2px solid #ecf0f1',
    borderRadius: '16px',
    fontSize: '16px',
    background: '#fafbfc',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    outline: 'none',
    ':focus': {
      borderColor: '#f093fb',
      background: 'white',
      boxShadow: '0 0 0 4px rgba(240,147,251,0.1)',
      transform: 'translateY(-1px)',
    },
    '::placeholder': {
      color: '#bdc3c7',
    },
  },
  submitBtn: {
    padding: '22px',
    background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    color: 'white',
    border: 'none',
    borderRadius: '16px',
    fontSize: '1.1rem',
    fontWeight: '700',
    cursor: 'pointer',
    letterSpacing: '0.5px',
    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
    textTransform: 'uppercase',
    position: 'relative',
    overflow: 'hidden',
    ':hover:not(:disabled)': {
      transform: 'translateY(-3px)',
      boxShadow: '0 15px 40px rgba(240,147,251,0.4)',
    },
    ':active': {
      transform: 'translateY(-1px)',
    },
    ':disabled': {
      opacity: '0.6',
      cursor: 'not-allowed',
      transform: 'none',
    },
  },
  links: {
    textAlign: 'center',
    marginTop: '35px',
    paddingTop: '25px',
    borderTop: '1px solid #ecf0f1',
  },
  link: {
    color: '#f093fb',
    textDecoration: 'none',
    fontWeight: '600',
    fontSize: '1rem',
    ':hover': {
      textDecoration: 'underline',
      color: '#f5576c',
    },
  },
  features: {
    marginTop: '40px',
    paddingTop: '30px',
    borderTop: '1px solid #ecf0f1',
  },
  featuresTitle: {
    textAlign: 'center',
    color: '#34495e',
    marginBottom: '15px',
    fontSize: '1.1rem',
    fontWeight: '600',
  },
  featuresList: {
    listStyle: 'none',
    padding: 0,
  },
};

export default RegisterPage;
