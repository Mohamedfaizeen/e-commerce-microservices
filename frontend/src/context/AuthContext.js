import React, { createContext, useState, useContext, useEffect } from 'react';
import axiosInstance from '../api/axios';

// Create the context
const AuthContext = createContext(null);

// AuthProvider wraps your entire app and provides auth state
// to every component without prop drilling
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // On app load, check if user was previously logged in
  // by reading token and user data from localStorage
  useEffect(() => {
    const token = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');
    if (token && savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      const response = await axiosInstance.post('/api/auth/login', {
        email,
        password,
      });

      const { token, email: userEmail, firstName, lastName, role } = response.data;

      // Save token and user info to localStorage
      // so they persist across browser refreshes
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify({
        email: userEmail,
        firstName,
        lastName,
        role,
      }));

      setUser({ email: userEmail, firstName, lastName, role });
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.error || 'Login failed',
      };
    }
  };

  const register = async (firstName, lastName, email, password) => {
    try {
      const response = await axiosInstance.post('/api/auth/register', {
        firstName,
        lastName,
        email,
        password,
      });

      const { token, email: userEmail, role } = response.data;

      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify({
        email: userEmail,
        firstName,
        lastName,
        role,
      }));

      setUser({ email: userEmail, firstName, lastName, role });
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.error || 'Registration failed',
      };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  // isAdmin checks if current user has admin role
  const isAdmin = () => user?.role === 'ROLE_ADMIN';

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isAdmin, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook — instead of importing AuthContext everywhere,
// components just call: const { user, login } = useAuth()
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};