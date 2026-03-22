import React from 'react';
import { useCart } from '../contexts/CartContext';
import { Link } from 'react-router-dom';

const CartPage = () => {
  const { cartItems, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart();

  if (cartItems.length === 0) {
    return (
      <div style={styles.emptyCart}>
        <h2 style={styles.emptyTitle}>Your Cart is Empty</h2>
        <p style={styles.emptySubtitle}>Add some products to get started</p>
        <Link to="/products" style={styles.emptyBtn}>Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Shopping Cart</h1>
      
      <div style={styles.content}>
        {/* Cart Items */}
        <div style={styles.itemsSection}>
          {cartItems.map(item => (
            <div key={item._id} style={styles.cartItem}>
              <img src={item.image || 'https://via.placeholder.com/80x80?text=Product'} 
                   alt={item.name} 
                   style={styles.itemImage} />
              
              <div style={styles.itemDetails}>
                <h3 style={styles.itemName}>{item.name}</h3>
                <p style={styles.itemBrand}>{item.brand}</p>
                <p style={styles.itemPrice}>${item.price.toFixed(2)}</p>
              </div>

              <div style={styles.quantityContainer}>
                <button 
                  onClick={() => updateQuantity(item._id, item.quantity - 1)}
                  style={styles.quantityBtn}
                >
                  -
                </button>
                <span style={styles.quantity}>{item.quantity}</span>
                <button 
                  onClick={() => updateQuantity(item._id, item.quantity + 1)}
                  style={styles.quantityBtn}
                >
                  +
                </button>
              </div>

              <div style={styles.itemTotal}>
                ${(item.price * item.quantity).toFixed(2)}
              </div>

              <button 
                onClick={() => removeFromCart(item._id)}
                style={styles.removeBtn}
              >
                ×
              </button>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div style={styles.summary}>
          <h3 style={styles.summaryTitle}>Order Summary</h3>
          <div style={styles.summaryRow}>
            <span>Subtotal:</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
          <div style={styles.summaryRow}>
            <span>Tax (8%):</span>
            <span>${(totalPrice * 0.08).toFixed(2)}</span>
          </div>
          <div style={styles.summaryRow}>
            <span>Shipping:</span>
            <span>$9.99</span>
          </div>
          <div style={styles.summaryTotalRow}>
            <span style={styles.totalLabel}>Total:</span>
            <span style={styles.totalPrice}>${(totalPrice * 1.08 + 9.99).toFixed(2)}</span>
          </div>
          
          <div style={styles.actionButtons}>
            <button style={styles.clearBtn} onClick={clearCart}>
              Clear Cart
            </button>
            <button style={styles.checkoutBtn}>
              Proceed to Checkout →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '40px 20px',
    maxWidth: '1400px',
    margin: '0 auto',
    fontFamily: 'Arial, sans-serif',
  },
  title: {
    fontSize: '2.5rem',
    textAlign: 'center',
    marginBottom: '40px',
    color: '#333',
  },
  content: {
    display: 'grid',
    gridTemplateColumns: '1fr 380px',
    gap: '40px',
    '@media (max-width: 1024px)': {
      gridTemplateColumns: '1fr',
      gap: '30px',
    },
  },
  itemsSection: {
    background: '#f8f9fa',
    borderRadius: '20px',
    padding: '30px',
  },
  cartItem: {
    display: 'grid',
    gridTemplateColumns: '80px 1fr auto 100px 40px',
    gap: '20px',
    alignItems: 'center',
    padding: '25px 0',
    borderBottom: '1px solid #eee',
    ':first-child': {
      paddingTop: 0,
    },
    ':last-child': {
      borderBottom: 'none',
      paddingBottom: 0,
    },
  },
  itemImage: {
    width: '80px',
    height: '80px',
    borderRadius: '12px',
    objectFit: 'cover',
  },
  itemDetails: {
    flex: 1,
  },
  itemName: {
    fontSize: '1.2rem',
    margin: '0 0 5px 0',
    color: '#333',
  },
  itemBrand: {
    color: '#666',
    fontSize: '0.9rem',
    margin: '0 0 8px 0',
  },
  itemPrice: {
    fontSize: '1rem',
    color: '#e74c3c',
    fontWeight: '500',
  },
  quantityContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    background: 'white',
    padding: '8px 12px',
    borderRadius: '25px',
    border: '1px solid #ddd',
  },
  quantityBtn: {
    width: '32px',
    height: '32px',
    border: 'none',
    background: '#f0f0f0',
    borderRadius: '50%',
    fontSize: '18px',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'all 0.2s',
    ':hover': {
      background: '#e0e0e0',
    },
  },
  quantity: {
    fontWeight: 'bold',
    minWidth: '25px',
    textAlign: 'center',
  },
  itemTotal: {
    fontSize: '1.2rem',
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'right',
  },
  removeBtn: {
    background: 'none',
    border: 'none',
    fontSize: '24px',
    color: '#999',
    cursor: 'pointer',
    padding: '10px',
    borderRadius: '50%',
    transition: 'all 0.2s',
    ':hover': {
      background: '#fee',
      color: '#e74c3c',
    },
  },
  summary: {
    background: 'white',
    borderRadius: '20px',
    padding: '40px',
    boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
  },
  summaryTitle: {
    fontSize: '1.8rem',
    marginBottom: '30px',
    color: '#333',
  },
  summaryRow: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '15px 0',
    borderBottom: '1px solid #eee',
    fontSize: '1rem',
  },
  summaryTotalRow: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '20px 0',
    borderTop: '3px solid #3498db',
    fontSize: '1.2rem',
    fontWeight: 'bold',
    marginTop: '20px',
  },
  totalLabel: {
    color: '#333',
  },
  totalPrice: {
    color: '#e74c3c',
    fontSize: '1.5rem',
  },
  actionButtons: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
    marginTop: '30px',
  },
  clearBtn: {
    padding: '15px',
    background: '#f8f9fa',
    color: '#666',
    border: '2px solid #ddd',
    borderRadius: '12px',
    cursor: 'pointer',
    fontSize: '1rem',
    transition: 'all 0.3s',
    ':hover': {
      background: '#e9ecef',
    },
  },
  checkoutBtn: {
    padding: '20px',
    background: 'linear-gradient(45deg, #27ae60, #2ecc71)',
    color: 'white',
    border: 'none',
    borderRadius: '12px',
    fontSize: '1.1rem',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'all 0.3s',
    ':hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 10px 30px rgba(46,204,113,0.4)',
    },
  },
  emptyCart: {
    textAlign: 'center',
    padding: '100px 20px',
    maxWidth: '600px',
    margin: '0 auto',
  },
  emptyTitle: {
    fontSize: '2.5rem',
    color: '#333',
    marginBottom: '20px',
  },
  emptySubtitle: {
    fontSize: '1.2rem',
    color: '#666',
    marginBottom: '40px',
  },
  emptyBtn: {
    display: 'inline-block',
    padding: '18px 40px',
    background: 'linear-gradient(45deg, #3498db, #2980b9)',
    color: 'white',
    textDecoration: 'none',
    fontWeight: 'bold',
    fontSize: '1.1rem',
    borderRadius: '50px',
    transition: 'all 0.3s',
  },
};

export default CartPage;
