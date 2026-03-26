import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axiosInstance from '../api/axios';
import { useCart } from '../context/CartContext';
import { ProductCardSkeleton } from '../components/Skeleton';

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchKeyword, setSearchKeyword] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [addedToCart, setAddedToCart] = useState({});

  const { addToCart } = useCart();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await axiosInstance.get('/api/products');
      setProducts(response.data);
      setFiltered(response.data);

      // Extract unique categories from product list
      const cats = ['All', ...new Set(response.data.map(p => p.category))];
      setCategories(cats);
    } catch (err) {
      setError('Failed to load products. Make sure your backend is running.');
    } finally {
      setLoading(false);
    }
  };

  // Filter products when category or search changes
  useEffect(() => {
    let result = products;

    if (selectedCategory !== 'All') {
      result = result.filter(p => p.category === selectedCategory);
    }

    if (searchKeyword.trim()) {
      result = result.filter(p =>
        p.name.toLowerCase().includes(searchKeyword.toLowerCase())
      );
    }

    setFiltered(result);
  }, [selectedCategory, searchKeyword, products]);

  const handleAddToCart = (product) => {
    addToCart(product);
    // Show "Added!" feedback for 1.5 seconds
    setAddedToCart(prev => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedToCart(prev => ({ ...prev, [product.id]: false }));
    }, 1500);
  };

  if (loading) return (
  <div style={styles.container}>
    <h1 style={styles.pageTitle}>Products</h1>
    <div style={styles.grid}>
      {[1,2,3,4,5,6].map(i => <ProductCardSkeleton key={i} />)}
    </div>
  </div>
);

  if (error) return (
    <div style={styles.center}>
      <p style={{ color: '#dc2626' }}>{error}</p>
    </div>
  );

  return (
    <div style={styles.container}>
      <h1 style={styles.pageTitle}>Products</h1>

      {/* Search Bar */}
      <input
        type="text"
        placeholder="Search products..."
        value={searchKeyword}
        onChange={(e) => setSearchKeyword(e.target.value)}
        style={styles.searchBar}
      />

      {/* Category Filter */}
      <div style={styles.categories}>
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            style={
              selectedCategory === cat
                ? styles.categoryBtnActive
                : styles.categoryBtn
            }
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      {filtered.length === 0 ? (
        <div style={styles.center}>
          <p>No products found.</p>
        </div>
      ) : (
        <div style={styles.grid}>
          {filtered.map(product => (
            <div key={product.id} style={styles.card}>
              {/* Product Image Placeholder */}
              <div style={styles.imagePlaceholder}>
                🛍️
              </div>

              <div style={styles.cardBody}>
                <span style={styles.category}>{product.category}</span>
                <h3 style={styles.productName}>{product.name}</h3>
                <p style={styles.description}>
                  {product.description?.substring(0, 80)}
                  {product.description?.length > 80 ? '...' : ''}
                </p>

                <div style={styles.cardFooter}>
                  <span style={styles.price}>
                    ${parseFloat(product.price).toFixed(2)}
                  </span>
                  <span style={styles.stock}>
                    {product.stockQuantity > 0
                      ? `${product.stockQuantity} in stock`
                      : 'Out of stock'}
                  </span>
                </div>

                <div style={styles.cardActions}>
                  <Link
                    to={`/products/${product.id}`}
                    style={styles.detailBtn}
                  >
                    View Details
                  </Link>
                  <button
                    onClick={() => handleAddToCart(product)}
                    style={
                      addedToCart[product.id]
                        ? styles.addedBtn
                        : styles.addBtn
                    }
                    disabled={product.stockQuantity === 0}
                  >
                    {addedToCart[product.id] ? '✓ Added!' : 'Add to Cart'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '40px 24px',
  },
  pageTitle: {
    fontSize: '32px',
    fontWeight: '700',
    color: '#1a1a2e',
    marginBottom: '24px',
  },
  searchBar: {
    width: '100%',
    padding: '12px 16px',
    border: '2px solid #e0e0e0',
    borderRadius: '8px',
    fontSize: '16px',
    marginBottom: '20px',
    boxSizing: 'border-box',
    outline: 'none',
  },
  categories: {
    display: 'flex',
    gap: '10px',
    flexWrap: 'wrap',
    marginBottom: '32px',
  },
  categoryBtn: {
    padding: '8px 20px',
    border: '2px solid #e0e0e0',
    borderRadius: '20px',
    backgroundColor: 'white',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
    color: '#666',
  },
  categoryBtnActive: {
    padding: '8px 20px',
    border: '2px solid #4f46e5',
    borderRadius: '20px',
    backgroundColor: '#4f46e5',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
    color: 'white',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '24px',
  },
  card: {
    backgroundColor: 'white',
    borderRadius: '12px',
    boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
    overflow: 'hidden',
    transition: 'transform 0.2s, box-shadow 0.2s',
  },
  imagePlaceholder: {
    height: '180px',
    backgroundColor: '#f3f4f6',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '60px',
  },
  cardBody: {
    padding: '20px',
  },
  category: {
    fontSize: '12px',
    fontWeight: '600',
    color: '#4f46e5',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  productName: {
    fontSize: '18px',
    fontWeight: '700',
    color: '#1a1a2e',
    margin: '8px 0',
  },
  description: {
    fontSize: '14px',
    color: '#666',
    lineHeight: '1.5',
    margin: '0 0 16px 0',
  },
  cardFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '16px',
  },
  price: {
    fontSize: '22px',
    fontWeight: '700',
    color: '#4f46e5',
  },
  stock: {
    fontSize: '12px',
    color: '#666',
  },
  cardActions: {
    display: 'flex',
    gap: '10px',
  },
  detailBtn: {
    flex: 1,
    padding: '10px',
    border: '2px solid #4f46e5',
    borderRadius: '8px',
    color: '#4f46e5',
    textDecoration: 'none',
    fontSize: '14px',
    fontWeight: '600',
    textAlign: 'center',
  },
  addBtn: {
    flex: 1,
    padding: '10px',
    backgroundColor: '#4f46e5',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
  },
  addedBtn: {
    flex: 1,
    padding: '10px',
    backgroundColor: '#16a34a',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
  },
  center: {
    textAlign: 'center',
    padding: '80px',
    color: '#666',
  },
};

export default ProductsPage;