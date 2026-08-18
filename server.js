const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Initial sample mock data for product listings
let products = [
  { id: 1, name: "Developer Hoodie", price: 49.99, description: "Comfortable code wear" },
  { id: 2, name: "Mechanical Keyboard", price: 99.99, description: "RGB clicky switches" }
];

let cart = [];

// 1. Get Product Catalog
app.get('/api/products', (req, res) => res.json(products));

// 2. Admin Endpoint: Control and Create New Products
app.post('/api/admin/products', (req, res) => {
  const { name, price, description } = req.body;
  if (!name || !price) return res.status(400).json({ error: "Missing required details" });
  
  const newProduct = { id: Date.now(), name, price: parseFloat(price), description };
  products.push(newProduct);
  res.status(201).json(newProduct);
});

// 3. Shopping Cart Endpoints
app.get('/api/cart', (req, res) => res.json(cart));

app.post('/api/cart', (req, res) => {
  const { productId } = req.body;
  const product = products.find(p => p.id === productId);
  if (!product) return res.status(404).json({ error: "Product not found" });
  
  cart.push(product);
  res.json({ message: "Added to cart", cart });
});

app.delete('/api/cart', (req, res) => {
  cart = [];
  res.json({ message: "Cart cleared/Order placed successfully" });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`E-commerce server running on port ${PORT}`));
