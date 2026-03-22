import React, { useState } from "react";
import { createProduct } from "../services/api";
function AddProduct({ onProductAdded }) {
  const [formData, setFormData] = useState({ name: "", price: "" });
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const newProduct = await createProduct(formData);
      onProductAdded(newProduct); // Update parent state
      setFormData({ name: "", price: "" }); // Reset form
    } catch (error) {
      console.error("Create failed:", error);
    }
  };
  return (
    <form onSubmit={handleSubmit}>
      <input
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="Product name"
        required
      />
      <input
        name="price"
        type="number"
        value={formData.price}
        onChange={handleChange}
        placeholder="Price"
        min="0"
        required
      />
      <button type="submit">Add Product</button>
    </form>
  );
}
export default AddProduct;