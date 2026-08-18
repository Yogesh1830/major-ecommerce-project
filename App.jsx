import React, { useState, useEffect } from 'react';

export default function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [isAdmin, setIsAdmin] = useState(false);

  // Form states for Admin panel
  const [newName, setNewName] = useState('');
  const [newPrice, setNewPrice] = useState('');
  const [newDesc, setNewDesc] = useState('');

  // Fetch shop items and current cart items
  useEffect(() => {
    fetch('http://localhost:5000/api/products').then(res => res.json()).then(data => setProducts(data));
    fetch('http://localhost:5000/api/cart').then(res => res.json()).then(data => setCart(data));
  }, []);

  const addToCart = async (productId) => {
    const res = await fetch('http://localhost:5000/api/cart', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId })
    });
    const data = await res.json();
    setCart(data.cart);
  };

  const checkout = async () => {
    await fetch('http://localhost:5000/api/cart', { method: 'DELETE' });
    setCart([]);
    alert("Order completed successfully!");
  };

  const handleAdminSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch('http://localhost:5000/api/admin/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: newName, price: newPrice, description: newDesc })
    });
    const freshlyCreatedProduct = await res.json();
    setProducts([...products, freshlyCreatedProduct]);
    setNewName(''); setNewPrice(''); setNewDesc('');
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '1000px', margin: '0 auto' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '2px solid #ccc', paddingBottom: '10px' }}>
        <h1>📦 DevShop Engine</h1>
        <button onClick={() => setIsAdmin(!isAdmin)} style={{ padding: '8px 12px' }}>
          Switch to {isAdmin ? 'Customer View' : 'Admin Panel'}
        </button>
      </header>

      {!isAdmin ? (
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px', marginTop: '20px' }}>
          {/* Shop Catalog */}
          <div>
            <h2>Products Catalog</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
              {products.map(p => (
                <div key={p.id} style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '5px' }}>
                  <h3>{p.name}</h3>
                  <p>{p.description}</p>
                  <p style={{ fontWeight: 'bold' }}>${p.price.toFixed(2)}</p>
                  <button onClick={() => addToCart(p.id)} style={{ padding: '6px 12px', background: '#28a745', color: '#fff', border: 'none', cursor: 'pointer' }}>
                    Add to Cart
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Active Cart Summary */}
          <div style={{ background: '#f9f9f9', padding: '15px', borderRadius: '5px' }}>
            <h2>Your Cart ({cart.length})</h2>
            {cart.map((item, idx) => (
              <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', padding: '5px 0', borderBottom: '1px solid #eee' }}>
                <span>{item.name}</span>
                <span>${item.price}</span>
              </div>
            ))}
            <h3 style={{ marginTop: '20px' }}>Total: ${cart.reduce((sum, item) => sum + item.price, 0).toFixed(2)}</h3>
            <button onClick={checkout} disabled={cart.length === 0} style={{ width: '100%', padding: '10px', background: '#0070f3', color: '#fff', border: 'none', marginTop: '10px', cursor: 'pointer' }}>
              Place Order
            </button>
          </div>
        </div>
      ) : (
        /* Admin Dashboard Mode */
        <div style={{ marginTop: '20px', maxWidth: '500px' }}>
          <h2>Admin Control Panel</h2>
          <form onSubmit={handleAdminSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <input type="text" placeholder="Product Name" value={newName} onChange={e => setNewName(e.target.value)} style={{ padding: '8px' }} required />
            <input type="number" step="0.01" placeholder="Price ($)" value={newPrice} onChange={e => setNewPrice(e.target.value)} style={{ padding: '8px' }} required />
            <textarea placeholder="Description" value={newDesc} onChange={e => setNewDesc(e.target.value)} style={{ padding: '8px' }} />
            <button type="submit" style={{ padding: '10px', background: '#333', color: '#fff', border: 'none', cursor: 'pointer' }}>
              Upload Product to Store
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
