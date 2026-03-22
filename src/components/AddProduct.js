import React, { useState } from "react";
import { Link } from "react-router-dom";
import { createProduct } from "../services/api";
import { useAuth } from "../contexts/AuthContext";

const styles = {
  container: {
    maxWidth: '600px',
    margin: '40px auto',
    padding: '40px',
    background: 'white',
    borderRadius: '20px',
    boxShadow: '0 20px 60px rgba(0,0,0,0.1)',
  },
  title: {
    textAlign: 'center',
    fontSize: '2.5rem',
    color: '#333',
    marginBottom: '10px',
  },
  restricted: {
    textAlign: 'center',
    padding: '60px 20px',
  },
  loginLink: {
    color: '#3498db',
    textDecoration: 'none',
    fontWeight: 'bold',
  },
  label: {
    display: 'block',
    marginBottom: '8px',
    fontWeight: '600',
    color: '#333',
    fontSize: '1rem',
  },
  inputGroup: {
    marginBottom: '25px',
  },
  input: {
    width: '100%',
    padding: '15px 20px',
    border: '2px solid #eee',
    borderRadius: '12px',
    fontSize: '16px',
    transition: 'border-color 0.3s',
    outline: 'none',
  },
  textarea: {
    width: '100%',
    padding: '15px 20px',
    border: '2px solid #eee',
    borderRadius: '12px',
    fontSize: '16px',
    fontFamily: 'Arial, sans-serif',
    resize: 'vertical',
    minHeight: '100px',
    transition: 'border-color 0.3s',
    outline: 'none',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  submitBtn: {
    padding: '20px',
    background: 'linear-gradient(45deg, #27ae60, #2ecc71)',
    color: 'white',
    border: 'none',
    borderRadius: '12px',
    fontSize: '1.2rem',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  },
};

function AddProduct({ onProductAdded }) {
  const { isAuthenticated } = useAuth();
  const [formData, setFormData] = useState({ name: "", price: "", description: "", brand: "", image: "" });

  if (!isAuthenticated) {
    return (
      <div style={styles.container}>
        <div style={styles.restricted}>
          <h3 style={{ color: '#e74c3c', marginBottom: '20px' }}>🔒 Login Required</h3>
          <p>Please <Link to="/login" style={styles.loginLink}>login</Link> to add products</p>
        </div>
      </div>
    );
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const newProduct = await createProduct(formData);
      onProductAdded(newProduct);
      setFormData({ name: "", price: "", description: "", brand: "", image: "" });
    } catch (error) {
      console.error("Create failed:", error);
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Add New Product</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.inputGroup}>
          <label style={styles.label}>Product Name *</label>
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter product name"
            style={styles.input}
            required
          />
        </div>
        
        <div style={styles.inputGroup}>
          <label style={styles.label}>Brand</label>
          <input
            name="brand"
            value={formData.brand}
            onChange={handleChange}
            placeholder="Enter brand name"
            style={styles.input}
          />
        </div>
        
        <div style={styles.inputGroup}>
          <label style={styles.label}>Price *</label>
          <input
            name="price"
            type="number"
            step="0.01"
            value={formData.price}
            onChange={handleChange}
            placeholder="0.00"
            style={styles.input}
            min="0"
            required
          />
        </div>
        
        <div style={styles.inputGroup}>
          <label style={styles.label}>Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter product description"
            style={styles.textarea}
          />
        </div>

        <div style={styles.inputGroup}>
          <label style={styles.label}>Image URL</label>
          <input
            name="image"
            value={formData.image}
            onChange={handleChange}
            placeholder="https://example.com/image.jpg"
            style={styles.input}
          />
        </div>
        
        <button type="submit" style={styles.submitBtn}>
          Create Product
        </button>
      </form>
    </div>
  );
}

export default AddProduct;
