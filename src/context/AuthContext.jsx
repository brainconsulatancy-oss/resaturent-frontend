import React, { createContext, useContext, useEffect, useState } from "react";
import { API_BASE } from '../lib/api';
import { getDashboardRole } from '../lib/roles';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  const clearSession = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('restaurant');
  };

  const validateAndRestoreSession = async () => {
    const storedToken = localStorage.getItem('token');
    if (!storedToken) {
      setLoading(false);
      return;
    }

    try {
      let restaurantId;
      try { restaurantId = JSON.parse(localStorage.getItem('restaurant'))?.id; } catch { localStorage.removeItem('restaurant'); }
      const response = await fetch(`${API_BASE}/user`, {
        headers: {
          Authorization: `Bearer ${storedToken}`,
          Accept: 'application/json',
          ...(Number.isSafeInteger(restaurantId) && restaurantId > 0 ? { 'X-Restaurant-Id': String(restaurantId) } : {}),
        },
      });

      if (!response.ok) {
        clearSession();
        setLoading(false);
        return;
      }

      const payload = await response.json();
      const resolvedUser = payload?.user ?? payload;
      if (!getDashboardRole(resolvedUser)) throw new Error('Account has no supported dashboard role.');

      setToken(storedToken);
      setUser(resolvedUser);
      localStorage.setItem('user', JSON.stringify(resolvedUser));
      if (resolvedUser.restaurant_id) localStorage.setItem('restaurant', JSON.stringify({ id: resolvedUser.restaurant_id }));
      else localStorage.removeItem('restaurant');
    } catch (error) {
      clearSession();
    } finally {
      setLoading(false);
    }
  };

  // Check for existing authentication on app load
  useEffect(() => {
    validateAndRestoreSession();
  }, []);

  const login = (newToken, userData, restaurantData) => {
    if (!getDashboardRole(userData)) throw new Error('Account has no supported dashboard role.');
    setToken(newToken);
    setUser(userData);
    localStorage.setItem('token', newToken);
    localStorage.setItem('user', JSON.stringify(userData));
    // Replace the previous account's restaurant when switching users.
    const restaurant = restaurantData || (userData.restaurant_id ? { id: userData.restaurant_id } : null);
    if (restaurant) localStorage.setItem('restaurant', JSON.stringify(restaurant));
    else localStorage.removeItem('restaurant');
  };

  const logout = async () => {
    try {
      if (token) {
        await fetch(`${API_BASE}/logout`, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          }
        });
      }
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      // Always clear local state regardless of API response
      clearSession();
    }
  };

  const isAuthenticated = !!token && !!getDashboardRole(user);

  const value = {
    user,
    token,
    loading,
    isAuthenticated,
    login,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
