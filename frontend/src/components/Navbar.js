import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav style={styles.nav}>
      <div style={styles.container}>
        <Link to="/" style={styles.brand}>
          🛒 ShopMicro
        </Link>

        <div style={styles.links}>
          <Link to="/products" style={styles.link}>Products</Link>

          {user ? (
            <>
              <Link to="/orders" style={styles.link}>My Orders</Link>
              <Link to="/profile" style={styles.link}>Profile</Link>
              {isAdmin() && (
                <span style={styles.adminBadge}>ADMIN</span>
              )}
              <span style={styles.userEmail}>{user.firstName}</span>
              <button onClick={handleLogout} style={styles.logoutBtn}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" style={styles.link}>Login</Link>
              <Link to="/register" style={styles.registerBtn}>
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    backgroundColor: '#1a1a2e',
    padding: '0 24px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.3)',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: '64px',
  },
  brand: {
    color: 'white',
    textDecoration: 'none',
    fontSize: '20px',
    fontWeight: '700',
  },
  links: {
    display: 'flex',
    alignItems: 'center',
    gap: '24px',
  },
  link: {
    color: '#ccc',
    textDecoration: 'none',
    fontSize: '15px',
    fontWeight: '500',
  },
  registerBtn: {
    backgroundColor: '#4f46e5',
    color: 'white',
    padding: '8px 20px',
    borderRadius: '8px',
    textDecoration: 'none',
    fontSize: '14px',
    fontWeight: '600',
  },
  logoutBtn: {
    backgroundColor: 'transparent',
    color: '#ccc',
    border: '1px solid #555',
    padding: '6px 16px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px',
  },
  userEmail: {
    color: '#a5b4fc',
    fontSize: '14px',
  },
  adminBadge: {
    backgroundColor: '#dc2626',
    color: 'white',
    padding: '2px 8px',
    borderRadius: '4px',
    fontSize: '11px',
    fontWeight: '700',
  },
};

export default Navbar;