import { useCart } from '../contexts/CartContext';
import { useState } from 'react';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div style={{ 
      background: 'white', 
      cursor: 'pointer',
      transition: 'transform 0.2s',
      ':hover': { transform: 'translateY(-4px)' }
    }}>
      <img 
        src={product.image} 
        alt={product.name} 
        style={{ 
          width: '100%', 
          aspectRatio: '4/5', 
          objectFit: 'contain',
          background: '#faf9f8',
          padding: '20px',
          marginBottom: '12px' 
        }} 
      />
      <h3 style={{ fontSize: '16px', fontWeight: '500', marginBottom: '4px' }}>
        {product.name.length > 50 ? product.name.substring(0, 50) + '...' : product.name}
      </h3>
      <p style={{ color: '#666', fontSize: '13px', marginBottom: '4px' }}>
        {product.year} • {product.category}
      </p>
      <p style={{ fontWeight: '600', margin: '8px 0', fontSize: '18px' }}>
        ¥{product.price.toLocaleString()}
      </p>
      <button 
        onClick={handleAdd} 
        className="btn" 
        style={{ 
          width: '100%',
          background: added ? '#2e7d32' : '#111',
          transition: '0.2s'
        }}
      >
        {added ? '✓ Added' : 'Add to cart'}
      </button>
    </div>
  );
}