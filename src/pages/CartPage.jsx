import { useState } from 'react';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { Link } from 'react-router-dom';

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, getTotal, checkout, isCheckingOut } = useCart();
  const { user } = useAuth();
  const [orderStatus, setOrderStatus] = useState(null);
  const [customerInfo, setCustomerInfo] = useState({
    name: user?.name || '',
    email: user?.email || ''
  });

  const handleCheckout = async (e) => {
    e.preventDefault();
    const result = await checkout(customerInfo.name, customerInfo.email, user?.id || 1);
    if (result.success) {
      setOrderStatus({ type: 'success', message: `Order #${result.orderId} placed successfully!` });
    } else {
      setOrderStatus({ type: 'error', message: 'Order failed. Please try again.' });
    }
  };

  if (cart.length === 0 && !orderStatus) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '80px 24px' }}>
        <h2>Your cart is empty</h2>
        <Link to="/" className="btn" style={{ marginTop: '20px', display: 'inline-block' }}>Continue Shopping</Link>
      </div>
    );
  }

  if (orderStatus?.type === 'success') {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '80px 24px' }}>
        <div style={{ fontSize: '64px', marginBottom: '20px' }}>🎉</div>
        <h2 style={{ color: '#2e7d32', marginBottom: '16px' }}>{orderStatus.message}</h2>
        <p style={{ marginBottom: '32px', color: '#666' }}>Thank you for shopping at ARCHIVE!</p>
        <Link to="/" className="btn" style={{ display: 'inline-block' }}>Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '48px 24px' }}>
      <h1 style={{ marginBottom: '32px' }}>Shopping Cart</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '48px' }}>
        {/* Cart Items */}
        <div>
          {cart.map(item => (
            <div key={item.id} style={{ 
              display: 'flex', 
              gap: '20px', 
              borderBottom: '1px solid #eee', 
              padding: '20px 0' 
            }}>
              <img 
                src={item.image} 
                alt={item.name} 
                style={{ width: '100px', height: '120px', objectFit: 'contain', background: '#faf9f8' }} 
              />
              <div style={{ flex: 1 }}>
                <h3 style={{ fontSize: '16px', marginBottom: '8px' }}>{item.name}</h3>
                <p style={{ color: '#666', fontSize: '14px', marginBottom: '8px' }}>{item.year}</p>
                <p style={{ fontWeight: '600', marginBottom: '12px' }}>¥{item.price.toLocaleString()}</p>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <select 
                    value={item.qty} 
                    onChange={e => updateQuantity(item.id, parseInt(e.target.value))} 
                    style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }}
                  >
                    {[1,2,3,4,5].map(n => <option key={n}>{n}</option>)}
                  </select>
                  <button 
                    onClick={() => removeFromCart(item.id)} 
                    className="btn-outline btn" 
                    style={{ padding: '6px 16px' }}
                  >
                    Remove
                  </button>
                </div>
              </div>
              <div style={{ fontWeight: 'bold', fontSize: '18px' }}>
                ¥{(item.price * item.qty).toLocaleString()}
              </div>
            </div>
          ))}
        </div>
        
        {/* Order Summary */}
        <div style={{ background: '#faf9f8', padding: '28px', height: 'fit-content', borderRadius: '8px' }}>
          <h3 style={{ marginBottom: '24px', fontSize: '20px' }}>Order Summary</h3>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
            <span>Subtotal ({cart.reduce((sum, i) => sum + i.qty, 0)} items)</span>
            <span>¥{getTotal().toLocaleString()}</span>
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
            <span>Shipping</span>
            <span>Free</span>
          </div>
          
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            marginBottom: '24px', 
            fontWeight: 'bold', 
            fontSize: '20px',
            paddingTop: '16px',
            borderTop: '1px solid #ddd'
          }}>
            <span>Total</span>
            <span>¥{getTotal().toLocaleString()}</span>
          </div>
          
          <form onSubmit={handleCheckout}>
            <input 
              type="text" 
              placeholder="Full name" 
              value={customerInfo.name} 
              onChange={e => setCustomerInfo({...customerInfo, name: e.target.value})} 
              required 
              style={{ width: '100%', marginBottom: '12px', padding: '12px', borderRadius: '4px', border: '1px solid #ddd' }} 
            />
            <input 
              type="email" 
              placeholder="Email" 
              value={customerInfo.email} 
              onChange={e => setCustomerInfo({...customerInfo, email: e.target.value})} 
              required 
              style={{ width: '100%', marginBottom: '20px', padding: '12px', borderRadius: '4px', border: '1px solid #ddd' }} 
            />
            
            {orderStatus?.type === 'error' && (
              <p style={{ color: '#c62828', marginBottom: '12px', fontSize: '14px' }}>{orderStatus.message}</p>
            )}
            
            <button 
              type="submit" 
              className="btn" 
              disabled={isCheckingOut} 
              style={{ width: '100%', padding: '14px' }}
            >
              {isCheckingOut ? 'Processing...' : 'Place Order'}
            </button>
          </form>
          
          <p style={{ fontSize: '12px', color: '#888', marginTop: '16px', textAlign: 'center' }}>
            Secure payment • Free returns within 14 days
          </p>
        </div>
      </div>
    </div>
  );
}