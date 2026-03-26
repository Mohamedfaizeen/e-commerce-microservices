import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../api/axios';
import { useToast } from './Toast;';

const CartDrawer = ({ isOpen, onClose }) => {
  const { cartItems, removeFromCart, updateQuantity, clearCart, cartTotal } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { addToast } = useToast();
  const [placing, setPlacing] = useState(false);
  const [message, setMessage] = useState('');

  const handlePlaceOrder = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    if (cartItems.length === 0) return;

    setPlacing(true);
    setMessage('');

    try {
      const orderPayload = {
        shippingAddress: `${user.firstName}'s default address`,
        items: cartItems.map(item => ({
          productId: item.id,
          quantity: item.quantity,
        })),
      };

      await axiosInstance.post('/api/orders', orderPayload);

      clearCart();
      addToast('Order placed successfully! Redirecting...', 'success');
      setTimeout(() => {
        onClose();
        navigate('/orders');
      }, 1500);

    } catch (error) {
      addToast(error.response?.data?.error || 'Failed to place order', 'error');
    }

    setPlacing(false);
  };

  return (
    <>
      {/* Dark overlay behind drawer */}
      {isOpen && (
        <div
          style={styles.overlay}
          onClick={onClose}
        />
      )}

      {/* Drawer panel */}
      <div style={{
        ...styles.drawer,
        transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
      }}>
        <div style={styles.header}>
          <h3 style={styles.title}>Your Cart ({cartItems.length})</h3>
          <button onClick={onClose} style={styles.closeBtn}>✕</button>
        </div>

        {cartItems.length === 0 ? (
          <div style={styles.empty}>
            <p style={{ fontSize: '40px' }}>🛒</p>
            <p>Your cart is empty</p>
          </div>
        ) : (
          <>
            <div style={styles.items}>
              {cartItems.map(item => (
                <div key={item.id} style={styles.item}>
                  <div style={styles.itemInfo}>
                    <p style={styles.itemName}>{item.name}</p>
                    <p style={styles.itemPrice}>
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>

                  <div style={styles.itemControls}>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      style={styles.qtyBtn}
                    >-</button>
                    <span style={styles.qty}>{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      style={styles.qtyBtn}
                    >+</button>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      style={styles.removeBtn}
                    >🗑</button>
                  </div>
                </div>
              ))}
            </div>

            <div style={styles.footer}>
              <div style={styles.total}>
                <span>Total:</span>
                <span style={styles.totalAmount}>${cartTotal.toFixed(2)}</span>
              </div>

              {message && (
                <div style={{
                  ...styles.message,
                  backgroundColor: message.includes('success') ? '#dcfce7' : '#fee2e2',
                  color: message.includes('success') ? '#16a34a' : '#dc2626',
                }}>
                  {message}
                </div>
              )}

              <button
                onClick={handlePlaceOrder}
                style={placing ? styles.orderBtnDisabled : styles.orderBtn}
                disabled={placing}
              >
                {placing ? 'Placing Order...' : 'Place Order'}
              </button>

              <button onClick={clearCart} style={styles.clearBtn}>
                Clear Cart
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
};

const styles = {
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    zIndex: 200,
  },
  drawer: {
    position: 'fixed',
    top: 0,
    right: 0,
    width: '380px',
    height: '100vh',
    backgroundColor: 'white',
    boxShadow: '-4px 0 20px rgba(0,0,0,0.15)',
    zIndex: 201,
    transition: 'transform 0.3s ease',
    display: 'flex',
    flexDirection: 'column',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '20px 24px',
    borderBottom: '1px solid #e5e7eb',
  },
  title: {
    margin: 0,
    fontSize: '18px',
    fontWeight: '700',
    color: '#1a1a2e',
  },
  closeBtn: {
    background: 'none',
    border: 'none',
    fontSize: '18px',
    cursor: 'pointer',
    color: '#666',
    padding: '4px',
  },
  empty: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#666',
  },
  items: {
    flex: 1,
    overflowY: 'auto',
    padding: '16px 24px',
  },
  item: {
    borderBottom: '1px solid #f3f4f6',
    paddingBottom: '16px',
    marginBottom: '16px',
  },
  itemInfo: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '8px',
  },
  itemName: {
    margin: 0,
    fontWeight: '600',
    fontSize: '14px',
    color: '#1a1a2e',
  },
  itemPrice: {
    margin: 0,
    fontWeight: '600',
    color: '#4f46e5',
  },
  itemControls: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  qtyBtn: {
    width: '28px',
    height: '28px',
    border: '1px solid #e5e7eb',
    borderRadius: '6px',
    backgroundColor: 'white',
    cursor: 'pointer',
    fontSize: '16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  qty: {
    fontSize: '14px',
    fontWeight: '600',
    minWidth: '24px',
    textAlign: 'center',
  },
  removeBtn: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    fontSize: '16px',
    marginLeft: '8px',
  },
  footer: {
    padding: '20px 24px',
    borderTop: '1px solid #e5e7eb',
  },
  total: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '16px',
    fontSize: '16px',
    fontWeight: '600',
  },
  totalAmount: {
    color: '#4f46e5',
    fontSize: '20px',
  },
  message: {
    padding: '10px 14px',
    borderRadius: '8px',
    marginBottom: '12px',
    fontSize: '14px',
    fontWeight: '500',
  },
  orderBtn: {
    width: '100%',
    padding: '14px',
    backgroundColor: '#4f46e5',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    marginBottom: '8px',
  },
  orderBtnDisabled: {
    width: '100%',
    padding: '14px',
    backgroundColor: '#a5a3f0',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'not-allowed',
    marginBottom: '8px',
  },
  clearBtn: {
    width: '100%',
    padding: '10px',
    backgroundColor: 'white',
    color: '#666',
    border: '1px solid #e5e7eb',
    borderRadius: '8px',
    fontSize: '14px',
    cursor: 'pointer',
  },
};

export default CartDrawer;