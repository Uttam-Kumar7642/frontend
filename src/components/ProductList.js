import React, { useState, useEffect } from 'react';
import { fetchProducts, deleteProduct } from '../services/api';
import ProductCard from './ProductCard';

const styles = {
  container: {
    padding: '40px 20px',
    maxWidth: '1400px',
    margin: '0 auto',
  },
  title: {
    fontSize: '2.8rem',
    textAlign: 'center',
    marginBottom: '20px',
    color: '#333',
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: '1.2rem',
    textAlign: 'center',
    marginBottom: '60px',
    color: '#666',
    maxWidth: '600px',
    marginLeft: 'auto',
    marginRight: 'auto',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
    gap: '30px',
    marginBottom: '40px',
  },
  loadMoreBtn: {
    display: 'block',
    margin: '0 auto',
    padding: '18px 50px',
    background: 'linear-gradient(45deg, #3498db, #2980b9)',
    color: 'white',
    border: 'none',
    borderRadius: '50px',
    fontSize: '1.2rem',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  },
  loadMoreBtnHover: {
    transform: 'translateY(-3px)',
    boxShadow: '0 12px 35px rgba(52,152,219,0.6)',
  },
  loading: {
    textAlign: 'center',
    fontSize: '1.2rem',
    padding: '60px',
    color: '#666',
  },
};

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);
  const PRODUCTS_PER_PAGE = 12;

  useEffect(() => {
    const loadData = async () => {
      try {
        const { data } = await fetchProducts();
        const sliced = data.slice(0, page * PRODUCTS_PER_PAGE);
        setProducts(sliced);
        setHasMore(data.length > page * PRODUCTS_PER_PAGE);
      } catch (error) {
        console.error("Failed to fetch products:", error);
        // Add fallback products for demo
        const fallbackProducts = [
          {
            _id: '1',
            name: 'Wireless Headphones Pro',
            price: 89.99,
            brand: 'SoundPro',
            image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop',
            description: 'Premium noise-cancelling with 30h battery'
          },
          {
            _id: '2',
            name: 'Smart Fitness Watch',
            price: 199.99,
            brand: 'TechTime',
            image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop',
            description: 'Heart rate, GPS, notifications & sleep tracking'
          },
          {
            _id: '3',
            name: 'Automatic Coffee Maker',
            price: 129.99,
            brand: 'BrewMaster',
            image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=300&fit=crop',
            description: '12-cup capacity with programmable timer'
          },
          {
            _id: '4',
            name: 'RGB Gaming Keyboard',
            price: 149.99,
            brand: 'GameKey',
            image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&h=300&fit=crop',
            description: 'Mechanical switches with customizable RGB'
          },
          {
            _id: '5',
            name: 'Portable Bluetooth Speaker',
            price: 79.99,
            brand: 'SoundWave',
            image: 'https://images.unsplash.com/photo-1624462881134-64cfb0eabf9c?w=400&h=300&fit=crop',
            description: '360° sound with 24h battery life'
          },
          {
            _id: '6',
            name: 'Adjustable Laptop Stand',
            price: 39.99,
            brand: 'ErgoTech',
            image: 'https://images.unsplash.com/photo-1587829741303-aa89a7814f64?w=400&h=300&fit=crop',
            description: 'Ergonomic design with heat dissipation'
          },
          {
            _id: '7',
            name: 'Wireless Mouse Pro',
            price: 49.99,
            brand: 'ClickMaster',
            image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=300&fit=crop',
            description: 'Ergonomic design with 8 buttons'
          },
          {
            _id: '8',
            name: '4K Webcam',
            price: 99.99,
            brand: 'CamPro',
            image: 'https://images.unsplash.com/photo-1588702547929-6b7d1f6105f1?w=400&h=300&fit=crop',
            description: 'Ultra HD webcam with AI background removal'
          },
          {
            _id: '9',
            name: 'Noise Cancelling Earbuds',
            price: 129.99,
            brand: 'EarTech',
            image: 'https://images.unsplash.com/photo-1579586140626-2886d4e0a758?w=400&h=300&fit=crop',
            description: 'True wireless with active noise cancellation'
          },
          {
            _id: '10',
            name: 'Office Chair Premium',
            price: 299.99,
            brand: 'ErgoChair',
            image: 'https://images.unsplash.com/photo-1588880324667-94dd8159c8c3?w=400&h=300&fit=crop',
            description: 'Ergonomic chair with lumbar support'
          },
          {
            _id: '11',
            name: 'Smart Light Bulbs (4-pack)',
            price: 59.99,
            brand: 'LightSmart',
            image: 'https://images.unsplash.com/photo-1558618047-3c8c76bd84ef?w=400&h=300&fit=crop',
            description: 'Voice controlled color changing bulbs'
          },
          {
            _id: '12',
            name: 'Wireless Charger Pad',
            price: 29.99,
            brand: 'ChargePro',
            image: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=400&h=300&fit=crop',
            description: 'Fast wireless charging for all devices'
          }
        ];
        setProducts(fallbackProducts.slice(0, page * PRODUCTS_PER_PAGE));
        setHasMore(true);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [page]);

  const handleLoadMore = () => {
    setPage(page + 1);
  };

  if (loading) return <div style={styles.loading}>Loading products...</div>;

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Our Products</h2>
      <p style={styles.subtitle}>Discover our amazing collection of products. Load more to see additional items.</p>
      <div style={styles.grid}>
        {products.map(product => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
      {hasMore && (
        <button 
          onClick={handleLoadMore}
          style={styles.loadMoreBtn}
          onMouseEnter={(e) => e.target.style.transform = 'translateY(-3px)'}
          onMouseLeave={(e) => e.target.style.transform = 'none'}
        >
          Load More Products
        </button>
      )}
    </div>
  );
};

export default ProductList;
