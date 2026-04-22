import { useEffect, useState } from 'react';
import { fetchProducts } from '../services/fakestore';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    async function loadProducts() {
      setLoading(true);
      const data = await fetchProducts();
      setProducts(data);
      
      // Получаем уникальные категории
      const uniqueCategories = [...new Set(data.map(p => p.category))];
      setCategories(uniqueCategories);
      setLoading(false);
    }
    loadProducts();
  }, []);

  const filteredProducts = filter === 'all' 
    ? products 
    : products.filter(p => p.category === filter);

  if (loading) return <Loader />;

  return (
    <div className="container" style={{ padding: '48px 24px' }}>
      <h1 style={{ fontSize: '32px', fontWeight: '400', marginBottom: '8px' }}>
        Archive Collection
      </h1>
      <p style={{ color: '#555', marginBottom: '32px' }}>
        Authentic vintage pieces from 80s–90s, curated from global archives
      </p>
      
      {/* Фильтр категорий */}
      <div style={{ 
        display: 'flex', 
        gap: '12px', 
        marginBottom: '48px',
        flexWrap: 'wrap',
        borderBottom: '1px solid #eee',
        paddingBottom: '16px'
      }}>
        <button 
          onClick={() => setFilter('all')}
          style={filterStyle(filter === 'all')}
        >
          All
        </button>
        {categories.map(cat => (
          <button 
            key={cat}
            onClick={() => setFilter(cat)}
            style={filterStyle(filter === cat)}
          >
            {cat === "men's clothing" ? "Men's Archive" : 
             cat === "women's clothing" ? "Women's Archive" : 
             cat === "jewelery" ? "Accessories" : "Electronics"}
          </button>
        ))}
      </div>
      
      <div className="grid">
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      
      {filteredProducts.length === 0 && (
        <div style={{ textAlign: 'center', padding: '60px' }}>
          No products in this category
        </div>
      )}
    </div>
  );
}

const filterStyle = (isActive) => ({
  background: isActive ? '#111' : 'transparent',
  color: isActive ? 'white' : '#333',
  border: '1px solid #ddd',
  padding: '8px 20px',
  cursor: 'pointer',
  fontSize: '14px',
  transition: '0.2s',
  borderRadius: '30px'
});