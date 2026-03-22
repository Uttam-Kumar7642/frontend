import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

const LoginPage = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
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

    try {
      // Mock authentication
      if (formData.email === 'user@test.com' && formData.password === 'password') {
        const userData = {
          id: '1',
          email: formData.email,
          name: 'John Doe',
          role: 'user'
        };
        const token = 'mock-jwt-token-123';
        login(userData, token);
        navigate('/');
      } else if (formData.email === 'admin@test.com' && formData.password === 'admin') {
        const userData = {
          id: '2',
          email: formData.email,
          name: 'Admin User',
          role: 'admin'
        };
        const token = 'mock-admin-jwt-token-456';
        login(userData, token);
        navigate('/add-product');
      } else {
        throw new Error('Invalid credentials');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.formContainer}>
        <h1 style={styles.title}>Welcome Back</h1>
        <p style={styles.subtitle}>Sign in to your account</p>
        
        {error && <div style={styles.error}>{error}</div>}
        
        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.inputGroup}>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email address"
              style={styles.input}
              required
              disabled={loading}
            />
          </div>
          
          <div style={styles.inputGroup}>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Password"
              style={styles.input}
              required
              disabled={loading}
            />
          </div>

          <button type="submit" style={styles.submitBtn} disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div style={styles.demo}>
          <p><strong>Demo Accounts:</strong></p>
          <p>User: <code>user@test.com</code> / <code>password</code></p>
          <p>Admin: <code>admin@test.com</code> / <code>admin</code></p>
        </div>

        <div style={styles.links}>
          <Link to="/register" style={styles.link}>Don't have an account? Register</Link>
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
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: '20px',
    fontFamily: 'Arial, sans-serif',
  },
  formContainer: {
    background: 'white',
    padding: '60px 40px',
    borderRadius: '20px',
    boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
    maxWidth: '450px',
    width: '100%',
  },
  title: {
    fontSize: '2.5rem',
    textAlign: 'center',
    marginBottom: '10px',
    color: '#333',
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: '1.1rem',
    textAlign: 'center',
    marginBottom: '40px',
    color: '#666',
  },
  error: {
    background: '#fee',
    color: '#c33',
    padding: '12px 20px',
    borderRadius: '10px',
    marginBottom: '20px',
    textAlign: 'center',
    fontWeight: '500',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  inputGroup: {
    position: 'relative',
  },
  input: {
    width: '100%',
    padding: '18px 10px',
    border: '2px solid #eee',
    borderRadius: '12px',
    fontSize: '16px',
    transition: 'all 0.3s ease',
    outline: 'none',
    ':focus': {
      borderColor: '#667eea',
      boxShadow: '0 0 0 3px rgba(102,126,234,0.1)',
    },
  },
  submitBtn: {
    padding: '18px',
    background: 'linear-gradient(45deg, #667eea, #764ba2)',
    color: 'white',
    border: 'none',
    borderRadius: '12px',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    ':hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 10px 30px rgba(102,126,234,0.4)',
    },
    ':disabled': {
      opacity: '0.7',
      cursor: 'not-allowed',
      transform: 'none',
    },
  },
  demo: {
    background: '#f8f9fa',
    padding: '20px',
    borderRadius: '12px',
    marginTop: '30px',
    fontSize: '0.9rem',
  },
  links: {
    textAlign: 'center',
    marginTop: '30px',
  },
  link: {
    color: '#667eea',
    textDecoration: 'none',
    fontWeight: '500',
    ':hover': {
      textDecoration: 'underline',
    },
  },
};

export default LoginPage;
