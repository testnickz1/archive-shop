import { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { fetchProducts, deleteProduct, fetchStats, addProduct } from '../services/mockApi';

export default function AdminPage() {
  const { user } = useAuth();
  const [products, setProducts] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: '',
    price: '',
    category: '',
    stock: '',
    year: new Date().getFullYear()
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    const productsData = await fetchProducts();
    const statsData = await fetchStats();
    setProducts(productsData);
    setStats(statsData);
    setLoading(false);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      await deleteProduct(id);
      await loadData();
    }
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    await addProduct({
      name: newProduct.name,
      price: parseInt(newProduct.price),
      category: newProduct.category,
      stock: parseInt(newProduct.stock),
      year: parseInt(newProduct.year)
    });
    setShowAddForm(false);
    setNewProduct({ name: '', price: '', category: '', stock: '', year: new Date().getFullYear() });
    await loadData();
  };

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (user.role !== 'admin') {
    return (
      <div style={{ textAlign: 'center', padding: '60px' }}>
        <h2>Access Denied</h2>
        <p>You don't have permission to access the admin panel.</p>
        <a href="/" style={{ color: '#111', textDecoration: 'underline' }}>Back to Shop</a>
      </div>
    );
  }

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '60px' }}>
        <div className="loader-spinner"></div>
        <p>Loading admin panel...</p>
      </div>
    );
  }

  return (
    <div style={{ padding: '48px 24px', maxWidth: '1400px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <div>
          <h1 style={{ fontSize: '28px', fontWeight: '400', marginBottom: '8px' }}>Admin Panel</h1>
          <p style={{ color: '#666' }}>Welcome back, {user.name}!</p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          style={{
            background: '#111',
            color: 'white',
            border: 'none',
            padding: '12px 24px',
            cursor: 'pointer',
            fontSize: '14px'
          }}
        >
          {showAddForm ? 'Cancel' : '+ Add New Product'}
        </button>
      </div>

      {/* Статистика */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '20px',
        marginBottom: '48px'
      }}>
        <div style={{ background: '#f5f5f5', padding: '20px', borderRadius: '8px' }}>
          <div style={{ fontSize: '32px', fontWeight: 'bold' }}>{stats.totalProducts || 0}</div>
          <div style={{ color: '#666', fontSize: '13px' }}>Total Products</div>
        </div>
        <div style={{ background: '#f5f5f5', padding: '20px', borderRadius: '8px' }}>
          <div style={{ fontSize: '32px', fontWeight: 'bold' }}>{stats.categoriesCount || 0}</div>
          <div style={{ color: '#666', fontSize: '13px' }}>Categories</div>
        </div>
        <div style={{ background: '#f5f5f5', padding: '20px', borderRadius: '8px' }}>
          <div style={{ fontSize: '32px', fontWeight: 'bold' }}>{stats.totalOrders || 0}</div>
          <div style={{ color: '#666', fontSize: '13px' }}>Total Orders</div>
        </div>
        <div style={{ background: '#f5f5f5', padding: '20px', borderRadius: '8px' }}>
          <div style={{ fontSize: '32px', fontWeight: 'bold' }}>¥{(stats.totalRevenue || 0).toLocaleString()}</div>
          <div style={{ color: '#666', fontSize: '13px' }}>Revenue</div>
        </div>
      </div>

      {/* Форма добавления товара */}
      {showAddForm && (
        <div style={{
          background: '#faf9f8',
          padding: '24px',
          marginBottom: '32px',
          border: '1px solid #eee'
        }}>
          <h3 style={{ marginBottom: '20px' }}>Add New Product</h3>
          <form onSubmit={handleAddProduct} style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
            <input
              type="text"
              placeholder="Product Name"
              value={newProduct.name}
              onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
              required
              style={{ padding: '12px', border: '1px solid #ddd' }}
            />
            <input
              type="number"
              placeholder="Price (¥)"
              value={newProduct.price}
              onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
              required
              style={{ padding: '12px', border: '1px solid #ddd' }}
            />
            <input
              type="text"
              placeholder="Category"
              value={newProduct.category}
              onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
              required
              style={{ padding: '12px', border: '1px solid #ddd' }}
            />
            <input
              type="number"
              placeholder="Stock"
              value={newProduct.stock}
              onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
              required
              style={{ padding: '12px', border: '1px solid #ddd' }}
            />
            <input
              type="number"
              placeholder="Year"
              value={newProduct.year}
              onChange={(e) => setNewProduct({ ...newProduct, year: e.target.value })}
              style={{ padding: '12px', border: '1px solid #ddd' }}
            />
            <button type="submit" style={{ background: '#111', color: 'white', border: 'none', cursor: 'pointer' }}>
              Save Product
            </button>
          </form>
        </div>
      )}

      {/* Таблица товаров */}
      <h2 style={{ marginBottom: '20px', fontSize: '20px' }}>Product Inventory</h2>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', background: 'white' }}>
          <thead>
            <tr style={{ background: '#111', color: 'white' }}>
              <th style={{ padding: '12px', textAlign: 'left' }}>ID</th>
              <th style={{ padding: '12px', textAlign: 'left' }}>Image</th>
              <th style={{ padding: '12px', textAlign: 'left' }}>Name</th>
              <th style={{ padding: '12px', textAlign: 'left' }}>Category</th>
              <th style={{ padding: '12px', textAlign: 'right' }}>Price</th>
              <th style={{ padding: '12px', textAlign: 'center' }}>Stock</th>
              <th style={{ padding: '12px', textAlign: 'center' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map(product => (
              <tr key={product.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '12px' }}>{product.id}</td>
                <td style={{ padding: '12px' }}>
                  <img src={product.image} alt={product.name} style={{ width: '50px', height: '50px', objectFit: 'contain' }} />
                </td>
                <td style={{ padding: '12px' }}>{product.name}</td>
                <td style={{ padding: '12px' }}>{product.category}</td>
                <td style={{ padding: '12px', textAlign: 'right' }}>¥{product.price.toLocaleString()}</td>
                <td style={{ padding: '12px', textAlign: 'center' }}>
                  <span style={{
                    background: product.stock < 5 ? '#ffebee' : '#e8f5e9',
                    color: product.stock < 5 ? '#c62828' : '#2e7d32',
                    padding: '4px 8px',
                    borderRadius: '4px',
                    fontSize: '12px'
                  }}>
                    {product.stock}
                  </span>
                </td>
                <td style={{ padding: '12px', textAlign: 'center' }}>
                  <button
                    onClick={() => handleDelete(product.id)}
                    style={{
                      background: 'transparent',
                      border: '1px solid #c62828',
                      color: '#c62828',
                      padding: '6px 12px',
                      cursor: 'pointer',
                      borderRadius: '4px'
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}