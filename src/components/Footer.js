import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

const Footer = () => {
  const location = useLocation();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        {/* Top Section */}
        <div style={styles.topSection}>
          <div style={styles.col}>
            <h3 style={styles.colTitle}>ShopEasy</h3>
            <p style={styles.colText}>
              Your trusted partner for quality products. Fast delivery, secure payments, 
              and exceptional customer service.
            </p>
            <div style={styles.social}>
              <a href="#facebook" style={styles.socialLink} aria-label="Facebook"><FaFacebook size={20} /></a>
              <a href="#twitter" style={styles.socialLink} aria-label="Twitter"><FaTwitter size={20} /></a>
              <a href="#instagram" style={styles.socialLink} aria-label="Instagram"><FaInstagram size={20} /></a>
              <a href="#youtube" style={styles.socialLink} aria-label="YouTube"><FaYoutube size={20} /></a>
            </div>
          </div>

          <div style={styles.col}>
            <h3 style={styles.colTitle}>Quick Links</h3>
            <ul style={styles.linkList}>
              <li><Link to="/" onClick={scrollToTop} style={styles.getLinkStyle('/', location.pathname)}>Home</Link></li>
              <li><Link to="/products" onClick={scrollToTop} style={styles.getLinkStyle('/products', location.pathname)}>Products</Link></li>
              <li><Link to="/categories" onClick={scrollToTop} style={styles.getLinkStyle('/categories', location.pathname)}>Categories</Link></li>
              <li><Link to="/cart" onClick={scrollToTop} style={styles.getLinkStyle('/cart', location.pathname)}>Cart</Link></li>
            </ul>
          </div>

          <div style={styles.col}>
            <h3 style={styles.colTitle}>Customer Service</h3>
            <ul style={styles.linkList}>
              <li style={styles.contactItem}><FaPhone /> <a href="tel:+15551234567" style={styles.contactLink}>+1 (555) 123-4567</a></li>
              <li style={styles.contactItem}><FaEnvelope /> <a href="mailto:support@shopeasy.com" style={styles.contactLink}>support@shopeasy.com</a></li>
              <li style={styles.contactItem}><FaMapMarkerAlt /> 123 Shopping St, Retail City, RC 12345</li>
              <li><Link to="/contact" onClick={scrollToTop} style={styles.getLinkStyle('/contact', location.pathname)}>Contact Us</Link></li>
            </ul>
          </div>

          <div style={styles.col}>
            <h3 style={styles.colTitle}>Newsletter</h3>
            <p style={styles.colText}>Get the latest updates and exclusive offers!</p>
            <div style={styles.newsletter}>
              <input type="email" placeholder="Enter your email" style={styles.newsletterInput} />
              <button style={styles.newsletterBtn}>Subscribe</button>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div style={styles.bottomSection}>
          <div style={styles.copyright}>
            © 2024 ShopEasy, Inc. All rights reserved. | Designed with ❤️ for modern shopping
          </div>
          <div style={styles.bottomLinks}>
            <Link to="/privacy" onClick={scrollToTop} style={styles.bottomLink}>Privacy Policy</Link>
            <Link to="/terms" onClick={scrollToTop} style={styles.bottomLink}>Terms of Service</Link>
            <Link to="/returns" onClick={scrollToTop} style={styles.bottomLink}>Returns & Refunds</Link>
            <Link to="/shipping" onClick={scrollToTop} style={styles.bottomLink}>Shipping Info</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

const styles = {
  footer: {
    background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
    color: '#e0e6ed',
    marginTop: '80px',
    fontFamily: 'system-ui, -apple-system, sans-serif',
  },
  container: {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '60px 40px 30px',
  },
  topSection: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '50px',
    marginBottom: '50px',
  },
  col: {
  },
  colTitle: {
    fontSize: '1.4rem',
    fontWeight: '700',
    color: '#fff',
    marginBottom: '20px',
    letterSpacing: '0.5px',
  },
  colText: {
    lineHeight: '1.7',
    opacity: '0.9',
    marginBottom: '20px',
    fontSize: '0.95rem',
  },
  social: {
    display: 'flex',
    gap: '15px',
  },
  socialLink: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '45px',
    height: '45px',
    background: 'rgba(255,255,255,0.1)',
    borderRadius: '50%',
    color: '#fff',
    textDecoration: 'none',
    transition: 'all 0.3s ease',
    backdropFilter: 'blur(10px)',
  },
  linkList: {
    listStyle: 'none',
    padding: 0,
    lineHeight: '2.2',
  },
  getLinkStyle: (currentPath, activePath) => ({
    color: currentPath === activePath ? '#fff' : '#e0e6ed',
    textDecoration: 'none',
    fontSize: '0.95rem',
    opacity: currentPath === activePath ? '1' : '0.9',
    transition: 'all 0.3s ease',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    padding: currentPath === activePath ? '4px 8px' : '0',
    borderRadius: currentPath === activePath ? '12px' : '0',
    background: currentPath === activePath ? 'rgba(255,255,255,0.15)' : 'transparent',
    ':hover': {
      color: '#fff',
      opacity: '1',
      paddingLeft: '5px',
    },
  }),
  contactItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    marginBottom: '8px',
  },
  contactLink: {
    color: '#e0e6ed',
    textDecoration: 'none',
    transition: 'all 0.3s ease',
  },
  newsletter: {
    display: 'flex',
    gap: '10px',
  },
  newsletterInput: {
    flex: 1,
    padding: '15px 20px',
    border: '2px solid rgba(255,255,255,0.2)',
    borderRadius: '50px',
    background: 'rgba(255,255,255,0.1)',
    color: '#fff',
    outline: 'none',
    backdropFilter: 'blur(10px)',
    fontSize: '0.95rem',
  },
  newsletterBtn: {
    padding: '15px 30px',
    background: 'linear-gradient(45deg, #667eea, #764ba2)',
    color: 'white',
    border: 'none',
    borderRadius: '50px',
    fontWeight: '600',
    cursor: 'pointer',
    fontSize: '0.95rem',
    transition: 'all 0.3s ease',
    whiteSpace: 'nowrap',
  },
  bottomSection: {
    paddingTop: '40px',
    borderTop: '1px solid rgba(255,255,255,0.1)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  copyright: {
    opacity: '0.8',
    fontSize: '0.9rem',
  },
  bottomLinks: {
    display: 'flex',
    gap: '25px',
  },
  bottomLink: {
    color: '#e0e6ed',
    textDecoration: 'none',
    fontSize: '0.9rem',
    opacity: '0.9',
    transition: 'all 0.3s ease',
  },
};

export default Footer;
