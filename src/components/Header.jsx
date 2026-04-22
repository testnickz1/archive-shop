import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function Header() {
  const { user, logout } = useAuth();
  
  console.log('Header - Current user:', user);

  return (
    <header style={{ 
      borderBottom: '1px solid #eee', 
      padding: '16px 24px',
      background: 'white'
    }}>
      <div style={{ 
        maxWidth: '1200px', 
        margin: '0 auto', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center' 
      }}>
        <Link to="/" style={{ fontSize: '24px', fontWeight: 'bold' }}>
          ARCHIVE
        </Link>
        
        <nav style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
          <Link to="/">Shop</Link>
          <Link to="/about">About</Link>
          
          {user ? (
            <>
              <span>👋 {user.name}</span>
              {user.role === 'admin' && (
                <Link to="/admin" style={{ 
                  background: '#111', 
                  color: 'white', 
                  padding: '6px 12px',
                  borderRadius: '4px'
                }}>
                  Admin
                </Link>
              )}
              <button 
                onClick={logout}
                style={{ 
                  background: 'transparent', 
                  border: '1px solid #111',
                  padding: '6px 16px',
                  cursor: 'pointer'
                }}
              >
                Logout
              </button>
            </>
          ) : (
            <Link to="/login">Login</Link>
          )}
          
          <Link to="/cart">🛒 Cart</Link>
        </nav>
      </div>
    </header>
  );
}