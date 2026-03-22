import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaShoppingCart, FaUser, FaSearch, FaSignOutAlt, FaTimes, FaBars } from "react-icons/fa";
import { useAuth } from "../contexts/AuthContext";
import { useCart } from "../contexts/CartContext";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, logout, isAuthenticated, loading } = useAuth();
  const { totalItems } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setMobileMenuOpen(false);
    navigate('/');
  };

  if (loading) return <div style={styles.loading}>Loading...</div>;

  return (
    <nav style={styles.nav}>
      {/* Logo */}
      <Link to="/" style={styles.logo} onClick={() => setMobileMenuOpen(false)}>ShopEasy</Link>

      {/* Desktop Menu */}
      <ul style={styles.desktopLinks}>
        <li><Link to="/" style={styles.link}>Home</Link></li>
        <li><Link to="/products" style={styles.link}>Products</Link></li>
        <li><Link to="/categories" style={styles.link}>Categories</Link></li>
        <li><Link to="/contact" style={styles.link}>Contact</Link></li>
      </ul>

      {/* Desktop Search & Right */}
      <div style={styles.desktopRight}>
        <div style={styles.searchContainer}>
          <FaSearch style={styles.searchIcon} />
          <input
            type="text"
            placeholder="Search products..."
            style={styles.search}
          />
        </div>
        <div style={styles.right}>
          {isAuthenticated ? (
            <>
              <Link to="/profile" style={styles.profileBtn}>
                <FaUser size={18} />
                <span style={styles.profileName}>{user?.name || user?.email}</span>
              </Link>
              <Link to="/cart" style={styles.cartBtn}>
                <FaShoppingCart size={20} />
                {totalItems > 0 && <span style={styles.cartCount}>{totalItems}</span>}
              </Link>
              <button onClick={handleLogout} style={styles.logoutBtn} title="Logout">
                <FaSignOutAlt size={18} />
              </button>
            </>
          ) : (
            <>
              <Link to="/login" style={styles.loginBtn}>
                Login
              </Link>
              <Link to="/cart" style={styles.cartBtn}>
                <FaShoppingCart size={20} />
                {totalItems > 0 && <span style={styles.cartCount}>{totalItems}</span>}
              </Link>
            </>
          )}
        </div>
      </div>

      {/* Mobile Menu Button */}
      <button 
        style={styles.mobileMenuBtn} 
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        aria-label="Toggle menu"
      >
        {mobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
      </button>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div style={styles.mobileMenuOverlay}>
          <ul style={styles.mobileLinks}>
            <li><Link to="/" style={styles.mobileLink} onClick={() => setMobileMenuOpen(false)}>Home</Link></li>
            <li><Link to="/products" style={styles.mobileLink} onClick={() => setMobileMenuOpen(false)}>Products</Link></li>
            <li><Link to="/categories" style={styles.mobileLink} onClick={() => setMobileMenuOpen(false)}>Categories</Link></li>
            <li><Link to="/contact" style={styles.mobileLink} onClick={() => setMobileMenuOpen(false)}>Contact</Link></li>
          </ul>
          
          <div style={styles.mobileRight}>
            <Link to="/cart" style={styles.mobileCartBtn} onClick={() => setMobileMenuOpen(false)}>
              <FaShoppingCart size={20} />
              Cart ({totalItems})
            </Link>
            {isAuthenticated ? (
              <>
                <Link to="/profile" style={styles.mobileProfileBtn} onClick={() => setMobileMenuOpen(false)}>
                  Profile
                </Link>
                <button onClick={handleLogout} style={styles.mobileLogoutBtn}>
                  Logout
                </button>
              </>
            ) : (
              <Link to="/login" style={styles.mobileLoginBtn} onClick={() => setMobileMenuOpen(false)}>
                Login
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

const styles = {
  nav: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '15px 20px',
    background: 'linear-gradient(135deg, #111 0%, #222 100%)',
    color: '#fff',
    boxShadow: '0 2px 20px rgba(0,0,0,0.3)',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
  },
  logo: {
    fontSize: 'clamp(1.5rem, 5vw, 2rem)',
    fontWeight: 'bold',
    textDecoration: 'none',
    color: '#fff',
    background: 'linear-gradient(45deg, #ff6b6b, #feca57)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    fontFamily: 'Arial, sans-serif',
  },
  desktopLinks: {
    display: 'flex',
    listStyle: 'none',
    gap: 'clamp(15px, 3vw, 30px)',
    margin: 0,
    padding: 0,
  },
  link: {
    color: '#fff',
    textDecoration: 'none',
    fontWeight: '500',
    fontSize: 'clamp(0.9rem, 2vw, 1rem)',
    padding: '12px 20px',
    borderRadius: '25px',
    transition: 'all 0.3s ease',
    whiteSpace: 'nowrap',
  },
  linkHover: {
    background: 'rgba(255,255,255,0.1)',
    transform: 'translateY(-2px)',
    boxShadow: '0 5px 15px rgba(0,0,0,0.2)',
  },
  desktopRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
    flexShrink: 0,
  },
  searchContainer: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
  },
  searchIcon: {
    position: 'absolute',
    left: '15px',
    color: '#999',
    zIndex: 2,
  },
  search: {
    padding: '12px 15px 12px 45px',
    width: 'clamp(200px, 25vw, 300px)',
    borderRadius: '25px',
    border: 'none',
    background: 'rgba(255,255,255,0.1)',
    color: '#fff',
    backdropFilter: 'blur(10px)',
    fontSize: 'clamp(0.85rem, 2vw, 0.95rem)',
    outline: 'none',
    transition: 'all 0.3s ease',
  },
  right: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  profileBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '10px 16px',
    background: 'rgba(255,255,255,0.1)',
    borderRadius: '25px',
    textDecoration: 'none',
    color: 'white',
    transition: 'all 0.3s',
    whiteSpace: 'nowrap',
  },
  profileName: {
    fontSize: 'clamp(0.8rem, 1.5vw, 0.875rem)',
    fontWeight: '500',
  },
  loginBtn: {
    padding: '12px 24px',
    borderRadius: '30px',
    background: 'linear-gradient(45deg, #ff6b6b, #feca57)',
    color: 'white',
    fontWeight: 'bold',
    fontSize: 'clamp(0.85rem, 2vw, 0.95rem)',
    cursor: 'pointer',
    textDecoration: 'none',
    transition: 'all 0.3s ease',
  },
  cartBtn: {
    position: 'relative',
    padding: '12px',
    borderRadius: '50%',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    textDecoration: 'none',
    color: 'white',
    display: 'flex',
    alignItems: 'center',
  },
  cartCount: {
    position: 'absolute',
    top: '-4px',
    right: '-4px',
    background: 'linear-gradient(45deg, #ff4757, #ff3838)',
    color: 'white',
    borderRadius: '50%',
    padding: '4px 6px',
    fontSize: '11px',
    fontWeight: 'bold',
    minWidth: '18px',
    textAlign: 'center',
    boxShadow: '0 2px 8px rgba(255,71,87,0.4)',
  },
  logoutBtn: {
    padding: '12px',
    border: 'none',
    background: 'rgba(255,255,255,0.1)',
    borderRadius: '50%',
    cursor: 'pointer',
    color: 'white',
    transition: 'all 0.3s ease',
  },
  mobileMenuBtn: {
    display: 'none',
    background: 'none',
    border: 'none',
    color: 'white',
    fontSize: '24px',
    cursor: 'pointer',
    padding: '12px',
    borderRadius: '8px',
    transition: 'all 0.3s ease',
  },
  loading: {
    padding: '20px',
    textAlign: 'center',
    color: '#fff',
  },
  mobileMenuOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'rgba(17,17,34,0.98)',
    backdropFilter: 'blur(20px)',
    zIndex: 999,
    display: 'flex',
    flexDirection: 'column',
    padding: '80px 20px 40px',
    animation: 'slideIn 0.3s ease',
  },
  mobileLinks: {
    listStyle: 'none',
    padding: 0,
    marginBottom: '40px',
    flex: 1,
  },
  mobileLink: {
    display: 'block',
    color: '#fff',
    textDecoration: 'none',
    fontSize: '1.4rem',
    fontWeight: '500',
    padding: '20px 0',
    borderBottom: '1px solid rgba(255,255,255,0.1)',
    transition: 'all 0.3s ease',
  },
  mobileRight: {
    borderTop: '1px solid rgba(255,255,255,0.1)',
    paddingTop: '30px',
  },
  mobileCartBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
    color: '#fff',
    textDecoration: 'none',
    fontSize: '1.2rem',
    fontWeight: '600',
    padding: '20px 0',
    marginBottom: '20px',
    borderBottom: '1px solid rgba(255,255,255,0.1)',
  },
  mobileProfileBtn: {
    display: 'block',
    color: '#fff',
    textDecoration: 'none',
    fontSize: '1.2rem',
    fontWeight: '600',
    padding: '20px 0',
    marginBottom: '15px',
  },
  mobileLoginBtn: {
    display: 'block',
    background: 'linear-gradient(45deg, #ff6b6b, #feca57)',
    color: 'white',
    textDecoration: 'none',
    fontWeight: 'bold',
    padding: '20px 30px',
    borderRadius: '12px',
    textAlign: 'center',
    fontSize: '1.2rem',
    transition: 'all 0.3s ease',
  },
  mobileLogoutBtn: {
    background: 'rgba(255,71,87,0.2)',
    color: 'white',
    border: 'none',
    fontWeight: '600',
    padding: '20px 30px',
    borderRadius: '12px',
    fontSize: '1.2rem',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    width: '100%',
    textAlign: 'center',
  },
};

export default Navbar;
