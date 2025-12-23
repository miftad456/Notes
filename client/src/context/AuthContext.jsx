import React, { createContext, useState, useContext, useEffect } from 'react';
import { authApi } from '../api/authApi';
import api from '../api/api';

export const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      // set user from stored data if available
      const storedUser = localStorage.getItem('user');
      if (storedUser) setUser(JSON.parse(storedUser));
      setLoading(false);
    } else {
      setLoading(false);
    }
  }, []);

  const fetchUser = async () => {
    try {
      const response = await authApi.getProfile();
      setUser(response.data);
      localStorage.setItem('user', JSON.stringify(response.data));
    } catch (error) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      setUser(null);
    }
  };

  const login = async (identifier, password) => {
    // identifier can be email or username from forms
    const credentials = { username: identifier, password };
    const response = await authApi.login(credentials);
    const token = response.data.accessToken || response.data.token;
    const userData = response.data.user || { username: response.data.username, id: response.data.id };
    if (token) {
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(userData));
      api.defaults.headers.common.Authorization = `Bearer ${token}`;
    }
    setUser(userData);
    return response.data;
  };

  const register = async (userData) => {
    // ensure we send username field expected by backend
    const payload = { username: userData.username || userData.email, password: userData.password };
    const response = await authApi.register(payload);
    const token = response.data.accessToken || response.data.token;
    const u = response.data.user || { username: response.data.username, id: response.data.id };
    if (token) {
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(u));
      api.defaults.headers.common.Authorization = `Bearer ${token}`;
    }
    setUser(u);
    return response.data;
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    delete api.defaults.headers.common.Authorization;
  };

  const value = {
    user,
    login,
    register,
    logout,
    loading,
    fetchUser
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};