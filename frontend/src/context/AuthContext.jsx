import { createContext, useContext, useState, useEffect } from 'react';
import api from '../api/fetchClient';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('gym_user');
    const token = localStorage.getItem('gym_token');
    if (storedUser && token) {
      try {
        setUser(JSON.parse(storedUser));
        setIsAuthenticated(true);
      } catch {
        localStorage.removeItem('gym_user');
        localStorage.removeItem('gym_token');
      }
    }
    setLoading(false);
  }, []);

  const loginAdmin = async (username, password) => {
    try {
      const response = await api.post('/auth/login', {
        username: username,
        password: password
      });

      if (response && response.success && response.role === 'Admin') {
        const userData = { 
          userId: response.userId,
          username: response.username,
          role: response.role, 
          name: username
        };
        localStorage.setItem('gym_token', response.token);
        localStorage.setItem('gym_user', JSON.stringify(userData));
        setUser(userData);
        setIsAuthenticated(true);
        return { success: true, role: 'Admin' };
      } else {
        return { success: false, message: 'Admin access denied' };
      }
    } catch (error) {
      console.error('Admin login error:', error);
      return { success: false, message: error.message };
    }
  };

  const loginMember = async (username, password) => {
    try {
      const response = await api.post('/auth/login', {
        username: username,
        password: password
      });

      if (response && response.success && response.role === 'MEMBER') {
        const userData = { 
          userId: response.userId,
          username: response.username,
          role: response.role, 
          name: username
        };
        localStorage.setItem('gym_token', response.token);
        localStorage.setItem('gym_user', JSON.stringify(userData));
        setUser(userData);
        setIsAuthenticated(true);
        return { success: true, role: 'MEMBER' };
      } else {
        return { success: false, message: 'Invalid credentials' };
      }
    } catch (error) {
      console.error('Member login error:', error);
      return { success: false, message: error.message };
    }
  };

  const registerMember = async (username, password, confirmPassword) => {
    try {
      const response = await api.post('/auth/register', {
        username: username,
        password: password,
        confirmPassword: confirmPassword
      });

      if (response && response.success) {
        const userData = { 
          userId: response.userId,
          username: response.username,
          role: response.role, 
          name: username
        };
        localStorage.setItem('gym_token', response.token);
        localStorage.setItem('gym_user', JSON.stringify(userData));
        setUser(userData);
        setIsAuthenticated(true);
        return { success: true, role: 'MEMBER', message: response.message };
      } else {
        return { success: false, message: response.message };
      }
    } catch (error) {
      console.error('Registration error:', error);
      return { success: false, message: error.message };
    }
  };

  const logout = () => {
    localStorage.removeItem('gym_token');
    localStorage.removeItem('gym_user');
    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ 
      isAuthenticated, 
      user, 
      loading, 
      loginAdmin, 
      loginMember,
      registerMember,
      logout 
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

