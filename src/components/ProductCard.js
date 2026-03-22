import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product);
  };

  return (
    <div style={styles.card}>
      <div style={styles.imageContainer}>
        <img src={product.image || 'https://via.placeholder.com/300x200?text=Product'} alt={product.name} style={styles.image} />
        <div style={styles.badge}>New</div>
      </div>
      <div style={styles.info}>
        <div style={styles.header}>
          <h3 style={styles.name}>{product.name}</h3>
          <span style={styles.brand}>{product.brand || 'Brand'}</span>
        </div>
        <p style={styles.description}>{product.description || 'No description available'}</p>
        <div style={styles.priceRow}>
          <span style={styles.price}>${product.price.toFixed(2)}</span>
          <div style={styles.actions}>
            <button onClick={handleAddToCart} style={styles.addToCartBtn}>
              Add to Cart
            </button>
            <Link to={`/product/${product._id}`} style={styles.viewDetailsBtn}>
              View Details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  card: {
    background: 'white',
    borderRadius: '20px',
    overflow: 'hidden',
    boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
    transition: 'all 0.4s ease',
    height: '100%',
    ':hover': {
      transform: 'translateY(-10px)',
      boxShadow: '0 25px 60px rgba(0,0,0,0.2)',
    },
  },
  imageContainer: {
    position: 'relative',
    height: '250px',
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'transform 0.4s ease',
  },
  badge: {
    position: 'absolute',
    top: '15px',
    right: '15px',
    background: 'linear-gradient(45deg, #27ae60, #2ecc71)',
    color: 'white',
    padding: '6px 12px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: '1px',
  },
  info: {
    padding: '25px',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '10px',
  },
  name: {
    fontSize: '1.4rem',
    fontWeight: '600',
    color: '#2c3e50',
    margin: '0',
    lineHeight: '1.3',
  },
  brand: {
    background: '#ecf0f1',
    color: '#7f8c8d',
    padding: '4px 10px',
    borderRadius: '15px',
    fontSize: '0.85rem',
    fontWeight: '500',
  },
  description: {
    color: '#7f8c8d',
    lineHeight: '1.6',
    marginBottom: '20px',
    fontSize: '0.95rem',
  },
  priceRow: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
  },
  price: {
    fontSize: '2.2rem',
    fontWeight: '800',
    color: '#e74c3c',
    margin: '0',
  },
  actions: {
    display: 'flex',
    gap: '12px',
  },
  addToCartBtn: {
    flex: 1,
    padding: '15px 20px',
    background: 'linear-gradient(45deg, #3498db, #2980b9)',
    color: 'white',
    border: 'none',
    borderRadius: '12px',
    fontSize: '1rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    ':hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 8px 25px rgba(52,152,219,0.4)',
    },
  },
  viewDetailsBtn: {
    flex: 1,
    padding: '15px 20px',
    background: 'linear-gradient(45deg, #95a5a6, #7f8c8d)',
    color: 'white',
    textDecoration: 'none',
    borderRadius: '12px',
    fontSize: '1rem',
    fontWeight: '600',
    textAlign: 'center',
    transition: 'all 0.3s ease',
    ':hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 8px 25px rgba(149,165,166,0.4)',
    },
  },
};

export default ProductCard;
