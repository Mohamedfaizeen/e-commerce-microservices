import React, { useState, useEffect } from 'react';
import axiosInstance from '../api/axios';

const statusColors = {
  PENDING: { bg: '#fef3c7', color: '#92400e' },
  CONFIRMED: { bg: '#dbeafe', color: '#1e40af' },
  SHIPPED: { bg: '#ede9fe', color: '#5b21b6' },
  DELIVERED: { bg: '#dcfce7', color: '#166534' },
  CANCELLED: { bg: '#fee2e2', color: '#991b1b' },
};

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [cancelling, setCancelling] = useState(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await axiosInstance.get('/api/orders');
      setOrders(response.data);
    } catch (err) {
      setError('Failed to load orders.');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (orderId) => {
    setCancelling(orderId);
    try {
      await axiosInstance.put(`/api/orders/${orderId}/cancel`);
      // Refresh orders after cancellation
      await fetchOrders();
    } catch (err) {
      alert(err.response?.data?.error || 'Could not cancel order');
    } finally {
      setCancelling(null);
    }
  };

  if (loading) return <div style={styles.center}><p>Loading orders...</p></div>;
  if (error) return <div style={styles.center}><p style={{ color: '#dc2626' }}>{error}</p></div>;

  return (
    <div style={styles.container}>
      <h1 style={styles.pageTitle}>My Orders</h1>

      {orders.length === 0 ? (
        <div style={styles.empty}>
          <p style={{ fontSize: '48px' }}>📦</p>
          <p style={{ fontSize: '18px', color: '#666' }}>No orders yet</p>
          <a href="/products" style={styles.shopBtn}>Start Shopping</a>
        </div>
      ) : (
        <div style={styles.orders}>
          {orders.map(order => {
            const statusStyle = statusColors[order.status] || {};
            return (
              <div key={order.id} style={styles.orderCard}>
                <div style={styles.orderHeader}>
                  <div>
                    <span style={styles.orderId}>Order #{order.id}</span>
                    <span style={styles.orderDate}>
                      {new Date(order.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <div style={styles.orderHeaderRight}>
                    <span style={{
                      ...styles.statusBadge,
                      backgroundColor: statusStyle.bg,
                      color: statusStyle.color,
                    }}>
                      {order.status}
                    </span>
                    {(order.status === 'PENDING' || order.status === 'CONFIRMED') && (
                      <button
                        onClick={() => handleCancel(order.id)}
                        style={styles.cancelBtn}
                        disabled={cancelling === order.id}
                      >
                        {cancelling === order.id ? 'Cancelling...' : 'Cancel'}
                      </button>
                    )}
                  </div>
                </div>

                {/* Order Items */}
                <div style={styles.orderItems}>
                  {order.items.map(item => (
                    <div key={item.id} style={styles.orderItem}>
                      <span style={styles.itemName}>{item.productName}</span>
                      <span style={styles.itemQty}>x{item.quantity}</span>
                      <span style={styles.itemTotal}>
                        ${parseFloat(item.subtotal).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                <div style={styles.orderFooter}>
                  <span style={styles.shippingAddr}>
                    📍 {order.shippingAddress}
                  </span>
                  <span style={styles.orderTotal}>
                    Total: ${parseFloat(order.totalAmount).toFixed(2)}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '900px',
    margin: '0 auto',
    padding: '40px 24px',
  },
  pageTitle: {
    fontSize: '32px',
    fontWeight: '700',
    color: '#1a1a2e',
    marginBottom: '32px',
  },
  empty: {
    textAlign: 'center',
    padding: '80px',
  },
  shopBtn: {
    display: 'inline-block',
    marginTop: '16px',
    padding: '12px 32px',
    backgroundColor: '#4f46e5',
    color: 'white',
    borderRadius: '8px',
    textDecoration: 'none',
    fontWeight: '600',
  },
  orders: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  orderCard: {
    backgroundColor: 'white',
    borderRadius: '12px',
    boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
    overflow: 'hidden',
  },
  orderHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px 24px',
    borderBottom: '1px solid #f3f4f6',
    backgroundColor: '#fafafa',
  },
  orderId: {
    fontWeight: '700',
    fontSize: '16px',
    color: '#1a1a2e',
    marginRight: '12px',
  },
  orderDate: {
    fontSize: '13px',
    color: '#999',
  },
  orderHeaderRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  statusBadge: {
    padding: '4px 12px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: '700',
  },
  cancelBtn: {
    padding: '6px 16px',
    backgroundColor: 'white',
    color: '#dc2626',
    border: '1px solid #dc2626',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '13px',
    fontWeight: '600',
  },
  orderItems: {
    padding: '16px 24px',
  },
  orderItem: {
    display: 'flex',
    alignItems: 'center',
    padding: '8px 0',
    borderBottom: '1px solid #f9fafb',
  },
  itemName: {
    flex: 1,
    fontSize: '14px',
    color: '#333',
    fontWeight: '500',
  },
  itemQty: {
    fontSize: '14px',
    color: '#666',
    marginRight: '24px',
  },
  itemTotal: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#1a1a2e',
    minWidth: '70px',
    textAlign: 'right',
  },
  orderFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px 24px',
    borderTop: '1px solid #f3f4f6',
    backgroundColor: '#fafafa',
  },
  shippingAddr: {
    fontSize: '13px',
    color: '#666',
  },
  orderTotal: {
    fontSize: '18px',
    fontWeight: '700',
    color: '#4f46e5',
  },
  center: {
    textAlign: 'center',
    padding: '80px',
    color: '#666',
  },
};

export default OrdersPage;