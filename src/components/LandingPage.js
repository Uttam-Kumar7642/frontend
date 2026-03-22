import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchProducts } from '../services/api';

const LandingPage = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadFeatured = async () => {
      try {
        const { data } = await fetchProducts();
        // Show first 6 products as featured
        setFeaturedProducts(data.slice(0, 6));
      } catch (error) {
        console.error('Failed to load featured products:', error);
        // Fallback static products
        setFeaturedProducts([
          {
            _id: '1',
            name: 'Wireless Headphones',
            price: 89.99,
            brand: 'SoundPro',
            image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop',
            description: 'Premium noise-cancelling headphones with 30h battery life'
          },
          {
            _id: '2',
            name: 'Smart Watch',
            price: 199.99,
            brand: 'TechTime',
            image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop',
            description: 'Fitness tracker with heart rate, GPS and notifications'
          },
          {
            _id: '3',
            name: 'Coffee Maker',
            price: 129.99,
            brand: 'BrewMaster',
            image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=300&fit=crop',
            description: 'Automatic coffee maker with 12-cup capacity and timer'
          },
          {
            _id: '4',
            name: 'Gaming Keyboard',
            price: 149.99,
            brand: 'GameKey',
            image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&h=300&fit=crop',
            description: 'RGB mechanical keyboard with customizable lighting'
          },
          {
            _id: '5',
            name: 'Bluetooth Speaker',
            price: 79.99,
            brand: 'SoundWave',
            image: 'https://images.unsplash.com/photo-1624462881134-64cfb0eabf9c?w=400&h=300&fit=crop',
            description: 'Portable speaker with 360° sound and 24h battery'
          },
          {
            _id: '6',
            name: 'Laptop Stand',
            price: 39.99,
            brand: 'ErgoTech',
            image: 'https://images.unsplash.com/photo-1587829741303-aa89a7814f64?w=400&h=300&fit=crop',
            description: 'Adjustable laptop stand for better ergonomics'
          }
        ]);
      } finally {
        setLoading(false);
      }
    };
    loadFeatured();
  }, []);

  if (loading) {
    return <div style={styles.loading}>Loading featured products...</div>;
  }

  return (
    <div style={styles.container}>
      {/* Hero Section */}
      <section style={styles.hero}>
        <div style={styles.heroContent}>
          <h1 style={styles.heroTitle}>Welcome to ShopEasy</h1>
          <p style={styles.heroSubtitle}>Discover amazing products at unbeatable prices. Your one-stop shop for everything you need.</p>
          <div style={styles.heroButtons}>
            <Link to="/products" style={styles.btnPrimary}>Shop Now</Link>
            <Link to="/categories" style={styles.btnSecondary}>Browse Categories</Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section style={styles.featuredSection}>
        <div style={styles.sectionContainer}>
          <h2 style={styles.sectionTitle}>Featured Products</h2>
          <div style={styles.productsGrid}>
            {featuredProducts.map(product => (
              <div key={product._id} style={styles.productPreviewCard}>
                <img src={product.image} alt={product.name} style={styles.productPreviewImage} />
                <div style={styles.productPreviewInfo}>
                  <div style={styles.productPreviewBrand}>{product.brand}</div>
                  <h3 style={styles.productPreviewName}>{product.name}</h3>
                  <div style={styles.productPreviewPrice}>${product.price.toFixed(2)}</div>
                </div>
              </div>
            ))}
          </div>
          <div style={styles.viewAllContainer}>
            <Link to="/products" style={styles.viewAllBtn}>View All Products</Link>
          </div>
        </div>
      </section>

      {/* Why Choose ShopEasy? - Premium Cards */}
      <section style={styles.whySection}>
        <div style={styles.sectionContainer}>
          <h2 style={styles.sectionTitle}>Why Choose ShopEasy?</h2>
          <div style={styles.whyGrid}>
            <div style={styles.whyCard}>
              <div style={styles.iconWideSelection}></div>
              <h3 style={styles.whyTitle}>Wide Selection</h3>
              <p>Thousands of top-quality products across hundreds of categories with new arrivals daily</p>
            </div>
            <div style={styles.whyCard}>
              <div style={styles.iconFastShipping}></div>
              <h3 style={styles.whyTitle}>Lightning Fast Shipping</h3>
              <p>Free shipping on orders over $50. Same-day dispatch from our warehouses</p>
            </div>
            <div style={styles.whyCard}>
              <div style={styles.iconBestPrice}></div>
              <h3 style={styles.whyTitle}>Best Prices Guaranteed</h3>
              <p>Price match guarantee + exclusive discounts for loyal customers</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    fontFamily: 'Arial, sans-serif',
  },
  loading: {
    textAlign: 'center',
    padding: '100px 20px',
    fontSize: '1.2rem',
    color: '#666',
  },
  hero: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    padding: '120px 20px',
    textAlign: 'center',
  },
  heroContent: {
    maxWidth: '900px',
    margin: '0 auto',
  },
  heroTitle: {
    fontSize: '3.5rem',
    marginBottom: '20px',
    fontWeight: 'bold',
    lineHeight: '1.2',
  },
  heroSubtitle: {
    fontSize: '1.3rem',
    marginBottom: '40px',
    opacity: 0.95,
    maxWidth: '600px',
    marginLeft: 'auto',
    marginRight: 'auto',
  },
  heroButtons: {
    display: 'flex',
    gap: '20px',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  btnPrimary: {
    background: 'linear-gradient(45deg, #ff6b6b, #feca57)',
    color: 'white',
    padding: '18px 40px',
    borderRadius: '50px',
    textDecoration: 'none',
    fontWeight: 'bold',
    fontSize: '1.2rem',
    boxShadow: '0 8px 25px rgba(255,107,107,0.4)',
    transition: 'all 0.3s ease',
  },
  btnSecondary: {
    background: 'transparent',
    color: 'white',
    padding: '18px 40px',
    borderRadius: '50px',
    textDecoration: 'none',
    fontWeight: 'bold',
    fontSize: '1.2rem',
    border: '2px solid rgba(255,255,255,0.8)',
    transition: 'all 0.3s ease',
  },
  featuredSection: {
    padding: '80px 0',
    background: '#f8f9fa',
  },
  sectionContainer: {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '0 20px',
  },
  sectionTitle: {
    fontSize: '2.8rem',
    textAlign: 'center',
    marginBottom: '60px',
    color: '#333',
    fontWeight: 'bold',
  },
  productsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '30px',
    marginBottom: '60px',
  },
  productPreviewCard: {
    background: 'white',
    borderRadius: '20px',
    overflow: 'hidden',
    boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
    transition: 'all 0.3s ease',
  },
  productPreviewImage: {
    width: '100%',
    height: '220px',
    objectFit: 'cover',
  },
  productPreviewInfo: {
    padding: '25px',
  },
  productPreviewBrand: {
    color: '#666',
    fontSize: '0.9rem',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    marginBottom: '8px',
  },
  productPreviewName: {
    fontSize: '1.4rem',
    marginBottom: '10px',
    color: '#333',
    lineHeight: '1.3',
  },
  productPreviewPrice: {
    fontSize: '1.8rem',
    fontWeight: 'bold',
    color: '#e74c3c',
    marginBottom: '15px',
  },
  viewAllContainer: {
    textAlign: 'center',
  },
  viewAllBtn: {
    display: 'inline-block',
    padding: '18px 50px',
    background: 'linear-gradient(45deg, #3498db, #2980b9)',
    color: 'white',
    textDecoration: 'none',
    fontWeight: 'bold',
    fontSize: '1.2rem',
    borderRadius: '50px',
    boxShadow: '0 8px 25px rgba(52,152,219,0.4)',
    transition: 'all 0.3s ease',
  },
  whySection: {
    padding: '100px 0',
    background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
  },
  whyGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
    gap: '40px',
  },
  whyCard: {
    background: 'white',
    padding: '50px 30px',
    borderRadius: '25px',
    boxShadow: '0 15px 50px rgba(0,0,0,0.08)',
    textAlign: 'center',
    position: 'relative',
    overflow: 'hidden',
    transition: 'all 0.4s ease',
    border: '1px solid rgba(255,255,255,0.8)',
    ':hover': {
      transform: 'translateY(-12px)',
      boxShadow: '0 30px 80px rgba(0,0,0,0.15)',
    },
  },
  iconWideSelection: {
    width: '80px',
    height: '80px',
    background: 'linear-gradient(135deg, #667eea, #764ba2)',
    borderRadius: '50%',
    margin: '0 auto 25px',
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 10px 30px rgba(102,126,234,0.3)',
  },
  iconFastShipping: {
    width: '80px',
    height: '80px',
    background: 'linear-gradient(135deg, #f093fb, #f5576c)',
    borderRadius: '50%',
    margin: '0 auto 25px',
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 10px 30px rgba(240,147,251,0.3)',
  },
  iconBestPrice: {
    width: '80px',
    height: '80px',
    background: 'linear-gradient(135deg, #4ecdc4, #44a08d)',
    borderRadius: '50%',
    margin: '0 auto 25px',
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 10px 30px rgba(78,205,196,0.3)',
  },
  whyTitle: {
    fontSize: '1.6rem',
    marginBottom: '20px',
    color: '#2c3e50',
    fontWeight: '700',
  },
};

export default LandingPage;
