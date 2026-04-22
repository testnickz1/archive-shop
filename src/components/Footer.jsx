export default function Footer() {
  return (
    <footer style={{ 
      borderTop: '1px solid #eee', 
      padding: '48px 0 24px', 
      marginTop: '60px',
      background: '#faf9f8'
    }}>
      <div className="container">
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(4, 1fr)', 
          gap: '40px',
          marginBottom: '40px'
        }}>
          <div>
            <h3 style={{ fontSize: '14px', fontWeight: '600', marginBottom: '16px' }}>ARCHIVE</h3>
            <p style={{ fontSize: '13px', color: '#666', lineHeight: '1.6' }}>
              Authentic vintage clothing from 1980-2000.
            </p>
          </div>
          <div>
            <h3 style={{ fontSize: '14px', fontWeight: '600', marginBottom: '16px' }}>Shop</h3>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li style={{ marginBottom: '8px' }}><a href="/" style={{ fontSize: '13px', color: '#666' }}>All Products</a></li>
              <li style={{ marginBottom: '8px' }}><a href="/" style={{ fontSize: '13px', color: '#666' }}>Men's Archive</a></li>
              <li style={{ marginBottom: '8px' }}><a href="/" style={{ fontSize: '13px', color: '#666' }}>Women's Archive</a></li>
            </ul>
          </div>
          <div>
            <h3 style={{ fontSize: '14px', fontWeight: '600', marginBottom: '16px' }}>Support</h3>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li style={{ marginBottom: '8px' }}><a href="/about" style={{ fontSize: '13px', color: '#666' }}>About Us</a></li>
              <li style={{ marginBottom: '8px' }}><a href="#" style={{ fontSize: '13px', color: '#666' }}>Shipping</a></li>
              <li style={{ marginBottom: '8px' }}><a href="#" style={{ fontSize: '13px', color: '#666' }}>Returns</a></li>
            </ul>
          </div>
          <div>
            <h3 style={{ fontSize: '14px', fontWeight: '600', marginBottom: '16px' }}>Follow Us</h3>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li style={{ marginBottom: '8px' }}><a href="#" style={{ fontSize: '13px', color: '#666' }}>Instagram</a></li>
              <li style={{ marginBottom: '8px' }}><a href="#" style={{ fontSize: '13px', color: '#666' }}>Twitter</a></li>
            </ul>
          </div>
        </div>
        <div style={{ textAlign: 'center', paddingTop: '24px', borderTop: '1px solid #ddd' }}>
          <p style={{ fontSize: '12px', color: '#999' }}>&copy; 2024 ARCHIVE. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}