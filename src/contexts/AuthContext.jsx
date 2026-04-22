import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('archive_user');
    const storedToken = localStorage.getItem('archive_token');
    
    if (storedUser && storedToken) {
      try {
        setUser(JSON.parse(storedUser));
        setToken(storedToken);
        console.log('User loaded from storage:', JSON.parse(storedUser));
      } catch (error) {
        console.error('Failed to parse user:', error);
        localStorage.removeItem('archive_user');
        localStorage.removeItem('archive_token');
      }
    }
    setLoading(false);
  }, []);

  const login = (userData, authToken) => {
    console.log('Logging in:', userData);
    setUser(userData);
    setToken(authToken);
    localStorage.setItem('archive_user', JSON.stringify(userData));
    localStorage.setItem('archive_token', authToken);
  };

  const logout = () => {
    console.log('Logging out');
    setUser(null);
    setToken(null);
    localStorage.removeItem('archive_user');
    localStorage.removeItem('archive_token');
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};