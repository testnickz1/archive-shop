export default function Loader() {
  return (
    <div className="container" style={{ 
      textAlign: 'center', 
      padding: '100px 24px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '20px'
    }}>
      <div style={{
        width: '48px',
        height: '48px',
        border: '3px solid #eee',
        borderTop: '3px solid #111',
        borderRadius: '50%',
        animation: 'spin 1s linear infinite'
      }} />
      <p>Loading archive pieces...</p>
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}