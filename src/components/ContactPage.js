import React from 'react';

const ContactPage = () => {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Contact Us</h1>
      <p style={styles.subtitle}>Get in touch with us for any inquiries</p>
      
      <div style={styles.content}>
        <div style={styles.contactInfo}>
          <h3 style={styles.sectionTitle}>Contact Information</h3>
          <div style={styles.infoItem}>
            <strong>Email:</strong> support@shopeasy.com
          </div>
          <div style={styles.infoItem}>
            <strong>Phone:</strong> (555) 123-4567
          </div>
          <div style={styles.infoItem}>
            <strong>Address:</strong> 123 Shopping St, Commerce City
          </div>
          <div style={styles.infoItem}>
            <strong>Hours:</strong> Mon-Fri 9AM-8PM, Sat-Sun 10AM-6PM
          </div>
        </div>

        <form style={styles.form}>
          <h3 style={styles.sectionTitle}>Send us a message</h3>
          <input style={styles.input} placeholder="Your Name" />
          <input style={styles.input} placeholder="Your Email" type="email" />
          <textarea style={styles.textarea} placeholder="Your Message" rows="5"></textarea>
          <button style={styles.submitBtn} type="submit">Send Message</button>
        </form>
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '60px 20px',
    maxWidth: '1000px',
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
  content: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '60px',
    '@media (max-width: 768px)': {
      gridTemplateColumns: '1fr',
      gap: '40px',
    },
  },
  contactInfo: {
    background: '#f8f9fa',
    padding: '40px',
    borderRadius: '15px',
  },
  sectionTitle: {
    fontSize: '1.5rem',
    marginBottom: '25px',
    color: '#333',
  },
  infoItem: {
    marginBottom: '20px',
    fontSize: '1.1rem',
  },
  form: {
    background: 'white',
    padding: '40px',
    borderRadius: '15px',
    boxShadow: '0 5px 20px rgba(0,0,0,0.1)',
  },
  input: {
    width: '100%',
    padding: '15px',
    marginBottom: '20px',
    border: '1px solid #ddd',
    borderRadius: '8px',
    fontSize: '1rem',
  },
  textarea: {
    width: '100%',
    padding: '15px',
    marginBottom: '20px',
    border: '1px solid #ddd',
    borderRadius: '8px',
    fontSize: '1rem',
    resize: 'vertical',
  },
  submitBtn: {
    width: '100%',
    padding: '15px',
    background: 'linear-gradient(45deg, #27ae60, #2ecc71)',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '1.1rem',
    fontWeight: 'bold',
    cursor: 'pointer',
  },
};

export default ContactPage;
