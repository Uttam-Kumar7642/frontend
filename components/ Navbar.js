import React from "react";
import { FaShoppingCart } from "react-icons/fa";

const Navbar = () => {
  return (
    <nav style={styles.nav}>
      {/* Logo */}
      <div style={styles.logo}>ShopEasy</div>

      {/* Menu Links */}
      <ul style={styles.links}>
        <li style={styles.link}>Home</li>
        <li style={styles.link}>Products</li>
        <li style={styles.link}>Categories</li>
        <li style={styles.link}>Contact</li>
      </ul>

      {/* Search Bar */}
      <div style={styles.searchContainer}>
        <input
          type="text"
          placeholder="Search products..."
          style={styles.search}
        />
      </div>

      {/* Right Side */}
      <div style={styles.right}>
        <button style={styles.loginBtn}>Login</button>

        <div style={styles.cart}>
          <FaShoppingCart size={20} />
          <span style={styles.cartCount}>2</span>
        </div>
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "15px 40px",
    backgroundColor: "#111",
    color: "#fff",
  },
  logo: {
    fontSize: "24px",
    fontWeight: "bold",
  },
  links: {
    display: "flex",
    listStyle: "none",
    gap: "20px",
  },
  link: {
    cursor: "pointer",
  },
  searchContainer: {
    flex: 1,
    display: "flex",
    justifyContent: "center",
  },
  search: {
    padding: "8px 12px",
    width: "250px",
    borderRadius: "5px",
    border: "none",
  },
  right: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
  },
  loginBtn: {
    padding: "8px 15px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  cart: {
    position: "relative",
    cursor: "pointer",
  },
  cartCount: {
    position: "absolute",
    top: "-8px",
    right: "-10px",
    background: "red",
    color: "white",
    borderRadius: "50%",
    padding: "2px 6px",
    fontSize: "12px",
  },
};

export default Navbar;
