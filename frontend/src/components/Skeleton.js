import React from 'react';

const Skeleton = ({ width = '100%', height = '20px', borderRadius = '6px' }) => {
  return (
    <div style={{
      width,
      height,
      borderRadius,
      background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)',
      backgroundSize: '200% 100%',
      animation: 'shimmer 1.5s infinite',
    }} />
  );
};

// Card skeleton for products grid
export const ProductCardSkeleton = () => (
  <div style={{
    backgroundColor: 'white',
    borderRadius: '12px',
    boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
    overflow: 'hidden',
  }}>
    <Skeleton height="180px" borderRadius="0" />
    <div style={{ padding: '20px' }}>
      <Skeleton height="12px" width="60px" />
      <div style={{ marginTop: '8px' }}>
        <Skeleton height="20px" width="80%" />
      </div>
      <div style={{ marginTop: '8px' }}>
        <Skeleton height="14px" />
      </div>
      <div style={{ marginTop: '8px' }}>
        <Skeleton height="14px" width="70%" />
      </div>
      <div style={{ marginTop: '16px', display: 'flex', gap: '10px' }}>
        <Skeleton height="38px" borderRadius="8px" />
        <Skeleton height="38px" borderRadius="8px" />
      </div>
    </div>

    <style>{`
      @keyframes shimmer {
        0% { background-position: -200% 0; }
        100% { background-position: 200% 0; }
      }
    `}</style>
  </div>
);

export default Skeleton;