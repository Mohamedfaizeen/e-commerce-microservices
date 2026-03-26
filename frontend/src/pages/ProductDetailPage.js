import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axiosInstance from '../api/axios';
import { useCart } from '../context/CartContext';

const ProductDetailPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axiosInstance.get(`/api/products/${id}`);
        setProduct(response.data);
      } catch (err) {
        setError('Product not found.');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (loading) return <div style={styles.center}><p>Loading...</p></div>;
  if (error) return <div style={styles.center}><p style={{ color: '#dc2626' }}>{error}</p></div>;
  if (!product) return null;

  return (
    <div style={styles.container}>
      <Link to="/products" style={styles.backLink}>← Back to Products</Link>

      <div style={styles.card}>
        {/* Product Image */}
        <div style={styles.imagePlaceholder}>🛍️</div>

        {/* Product Info */}
        <div style={styles.info}>
          <span style={styles.category}>{product.category}</span>
          <h1 style={styles.name}>{product.name}</h1>
          <p style={styles.description}>{product.description}</p>

          <div style={styles.priceRow}>
            <span style={styles.price}>
              ${parseFloat(product.price).toFixed(2)}
            </span>
            <span style={styles.stock}>
              {product.stockQuantity > 0
                ? `✓ ${product.stockQuantity} in stock`
                : '✗ Out of stock'}
            </span>
          </div>

          {/* Quantity Selector */}
          <div style={styles.quantityRow}>
            <label style={styles.label}>Quantity:</label>
            <div style={styles.quantityControls}>
              <button
                onClick={() => setQuantity(q => Math.max(1, q - 1))}
                style={styles.qtyBtn}
              >-</button>
              <span style={styles.qtyDisplay}>{quantity}</span>
              <button
                onClick={() => setQuantity(q =>
                  Math.min(product.stockQuantity, q + 1)
                )}
                style={styles.qtyBtn}
              >+</button>
            </div>
          </div>

          <button
            onClick={handleAddToCart}
            style={
              added ? styles.addedBtn :
              product.stockQuantity === 0 ? styles.disabledBtn : styles.addBtn
            }
            disabled={product.stockQuantity === 0}
          >
            {added ? '✓ Added to Cart!' :
             product.stockQuantity === 0 ? 'Out of Stock' : 'Add to Cart'}
          </button>

          <div style={styles.metaInfo}>
            <p>Product ID: #{product.id}</p>
            <p>Added: {new Date(product.createdAt).toLocaleDateString()}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1000px',
    margin: '0 auto',
    padding: '40px 24px',
  },
  backLink: {
    color: '#4f46e5',
    textDecoration: 'none',
    fontWeight: '600',
    fontSize: '14px',
    display: 'inline-block',
    marginBottom: '24px',
  },
  card: {
    backgroundColor: 'white',
    borderRadius: '12px',
    boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
    overflow: 'hidden',
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
  },
  imagePlaceholder: {
    backgroundColor: '#f3f4f6',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '100px',
    minHeight: '400px',
  },
  info: {
    padding: '40px',
  },
  category: {
    fontSize: '12px',
    fontWeight: '600',
    color: '#4f46e5',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  name: {
    fontSize: '28px',
    fontWeight: '800',
    color: '#1a1a2e',
    margin: '8px 0 16px 0',
  },
  description: {
    fontSize: '16px',
    color: '#555',
    lineHeight: '1.6',
    marginBottom: '24px',
  },
  priceRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    marginBottom: '24px',
  },
  price: {
    fontSize: '32px',
    fontWeight: '800',
    color: '#4f46e5',
  },
  stock: {
    fontSize: '14px',
    color: '#666',
  },
  quantityRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    marginBottom: '24px',
  },
  label: {
    fontWeight: '600',
    fontSize: '14px',
    color: '#333',
  },
  quantityControls: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    border: '2px solid #e0e0e0',
    borderRadius: '8px',
    padding: '4px 8px',
  },
  qtyBtn: {
    background: 'none',
    border: 'none',
    fontSize: '20px',
    cursor: 'pointer',
    color: '#4f46e5',
    fontWeight: '700',
    padding: '0 4px',
  },
  qtyDisplay: {
    fontSize: '18px',
    fontWeight: '700',
    minWidth: '32px',
    textAlign: 'center',
  },
  addBtn: {
    width: '100%',
    padding: '16px',
    backgroundColor: '#4f46e5',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: '700',
    cursor: 'pointer',
    marginBottom: '24px',
  },
  addedBtn: {
    width: '100%',
    padding: '16px',
    backgroundColor: '#16a34a',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: '700',
    cursor: 'pointer',
    marginBottom: '24px',
  },
  disabledBtn: {
    width: '100%',
    padding: '16px',
    backgroundColor: '#e5e7eb',
    color: '#9ca3af',
    border: 'none',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: '700',
    cursor: 'not-allowed',
    marginBottom: '24px',
  },
  metaInfo: {
    fontSize: '12px',
    color: '#aaa',
  },
  center: {
    textAlign: 'center',
    padding: '80px',
    color: '#666',
  },
};

export default ProductDetailPage;