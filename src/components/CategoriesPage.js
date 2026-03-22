import React from 'react';

const CategoriesPage = () => {
  const categories = [
    { name: 'Electronics', count: 150 },
    { name: 'Clothing', count: 320 },
    { name: 'Home & Garden', count: 89 },
    { name: 'Sports', count: 210 },
    { name: 'Books', count: 450 },
    { name: 'Toys', count: 180 },
  ];

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Product Categories</h1>
      <p style={styles.subtitle}>Browse our wide selection of categories</p>
      <div style={styles.grid}>
        {categories.map((category, index) => (
          <div key={index} style={styles.categoryCard}>
            <h3 style={styles.categoryName}>{category.name}</h3>
            <p style={styles.categoryCount}>{category.count} products</p>
            <button style={styles.exploreBtn}>Explore</button>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '60px 20px',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  title: {
    fontSize: '2.5rem',
    textAlign: 'center',
    marginBottom: '10px',
    color: '#333',
  },
  subtitle: {
    fontSize: '1.2rem',
    textAlign: 'center',
    marginBottom: '50px',
    color: '#666',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '30px',
  },
  categoryCard: {
    background: 'white',
    padding: '30px 20px',
    borderRadius: '15px',
    boxShadow: '0 5px 20px rgba(0,0,0,0.1)',
    textAlign: 'center',
    transition: 'transform 0.3s',
  },
  categoryName: {
    fontSize: '1.5rem',
    marginBottom: '10px',
    color: '#333',
  },
  categoryCount: {
    color: '#666',
    marginBottom: '20px',
  },
  exploreBtn: {
    background: 'linear-gradient(45deg, #3498db, #2980b9)',
    color: 'white',
    border: 'none',
    padding: '12px 24px',
    borderRadius: '25px',
    fontWeight: 'bold',
    cursor: 'pointer',
  },
};

export default CategoriesPage;
