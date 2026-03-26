import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const HomePage = () => {
  const { user } = useAuth();

  return (
    <div style={styles.container}>
      <div style={styles.hero}>
        <h1 style={styles.title}>
          Welcome{user ? `, ${user.firstName}` : ''} to ShopMicro
        </h1>
        <p style={styles.subtitle}>
          A full-stack microservices e-commerce platform built with
          Spring Boot, JWT, Redis, Docker and React
        </p>
        <div style={styles.buttons}>
          <Link to="/products" style={styles.primaryBtn}>
            Browse Products
          </Link>
          {!user && (
            <Link to="/register" style={styles.secondaryBtn}>
              Get Started
            </Link>
          )}
          {user && (
            <Link to="/orders" style={styles.secondaryBtn}>
              My Orders
            </Link>
          )}
        </div>
      </div>

      <div style={styles.features}>
        {[
          {
            icon: '🔐',
            title: 'Secure Auth',
            desc: 'JWT authentication with BCrypt password hashing',
          },
          {
            icon: '⚡',
            title: 'Redis Caching',
            desc: 'Product catalog cached for ultra-fast responses',
          },
          {
            icon: '🐳',
            title: 'Dockerized',
            desc: 'All services running in Docker containers',
          },
          {
            icon: '🔀',
            title: 'Microservices',
            desc: 'Auth, User, Product, Order + API Gateway',
          },
        ].map((feature) => (
          <div key={feature.title} style={styles.featureCard}>
            <div style={styles.featureIcon}>{feature.icon}</div>
            <h3 style={styles.featureTitle}>{feature.title}</h3>
            <p style={styles.featureDesc}>{feature.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '40px 24px',
  },
  hero: {
    textAlign: 'center',
    padding: '80px 0 60px',
  },
  title: {
    fontSize: '48px',
    fontWeight: '800',
    color: '#1a1a2e',
    margin: '0 0 16px 0',
  },
  subtitle: {
    fontSize: '18px',
    color: '#666',
    maxWidth: '600px',
    margin: '0 auto 40px',
    lineHeight: '1.6',
  },
  buttons: {
    display: 'flex',
    gap: '16px',
    justifyContent: 'center',
  },
  primaryBtn: {
    backgroundColor: '#4f46e5',
    color: 'white',
    padding: '14px 32px',
    borderRadius: '8px',
    textDecoration: 'none',
    fontSize: '16px',
    fontWeight: '600',
  },
  secondaryBtn: {
    backgroundColor: 'white',
    color: '#4f46e5',
    padding: '14px 32px',
    borderRadius: '8px',
    textDecoration: 'none',
    fontSize: '16px',
    fontWeight: '600',
    border: '2px solid #4f46e5',
  },
  features: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '24px',
    marginTop: '40px',
  },
  featureCard: {
    backgroundColor: 'white',
    padding: '32px 24px',
    borderRadius: '12px',
    boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
    textAlign: 'center',
  },
  featureIcon: {
    fontSize: '40px',
    marginBottom: '16px',
  },
  featureTitle: {
    fontSize: '18px',
    fontWeight: '700',
    color: '#1a1a2e',
    margin: '0 0 8px 0',
  },
  featureDesc: {
    fontSize: '14px',
    color: '#666',
    lineHeight: '1.5',
    margin: 0,
  },
};

export default HomePage;