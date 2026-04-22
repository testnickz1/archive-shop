import React from 'react';

export default function AboutPage() {
  return (
    <div className="container" style={{ maxWidth: '900px', margin: '0 auto', padding: '60px 24px' }}>
      <h1 style={{ fontSize: '36px', fontWeight: '400', marginBottom: '24px' }}>About ARCHIVE</h1>
      
      <div style={{ marginBottom: '40px' }}>
        <p style={{ fontSize: '18px', lineHeight: '1.6', marginBottom: '20px', color: '#333' }}>
          We are not a vintage store — we are archivists. Every piece is sourced from 1980–2000, 
          authenticated and restored. Inspired by Japanese minimalism but dedicated to rare finds.
        </p>
        
        <p style={{ fontSize: '16px', lineHeight: '1.6', marginBottom: '20px', color: '#555' }}>
          Our mission: preserve the garments that defined subcultures. Based in Tokyo, shipping worldwide.
        </p>
      </div>
      
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(3, 1fr)', 
        gap: '30px',
        marginTop: '48px',
        paddingTop: '48px',
        borderTop: '1px solid #eee'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '40px', marginBottom: '12px' }}>📦</div>
          <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '8px' }}>10,000+ Items</h3>
          <p style={{ fontSize: '13px', color: '#666' }}>Archived and cataloged</p>
        </div>
        
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '40px', marginBottom: '12px' }}>🧵</div>
          <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '8px' }}>In-house Restoration</h3>
          <p style={{ fontSize: '13px', color: '#666' }}>Expert craftsmanship</p>
        </div>
        
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '40px', marginBottom: '12px' }}>🌍</div>
          <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '8px' }}>Carbon-neutral Shipping</h3>
          <p style={{ fontSize: '13px', color: '#666' }}>Eco-friendly packaging</p>
        </div>
      </div>
      
      <div style={{ 
        background: '#f5f5f5', 
        padding: '32px', 
        marginTop: '48px',
        borderRadius: '8px',
        textAlign: 'center'
      }}>
        <p style={{ fontSize: '14px', color: '#666', marginBottom: '8px' }}>📍 Based in Tokyo, Japan</p>
        <p style={{ fontSize: '14px', color: '#666' }}>✉️ hello@archive.com</p>
      </div>
    </div>
  );
}