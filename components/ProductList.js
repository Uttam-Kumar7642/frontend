import React, { useState, useEffect } from 'react';
import { fetchProducts, deleteProduct } from '../services/api';
function ProductList() {
const [products, setProducts] = useState([]);
const [loading, setLoading] = useState(true);
useEffect(() => {
const loadData = async () => {
try {
const { data } = await fetchProducts();
setProducts(data);
} catch (error) {
console.error("Failed to fetch products:", error);
} finally {
setLoading(false);
}
};
loadData();
}, []);
const handleDelete = async (id) => {
await deleteProduct(id);
setProducts(products.filter(product => product._id !== id));
};
if (loading) return <div>Loading...</div>;
return (
<div>
<h2>Products</h2>
{products.map(product => (
<div key={product._id}>
{product.name} - ${product.price}
<button onClick={() => handleDelete(product._id)}>Delete</button>
</div>
))}
</div>
);
 }