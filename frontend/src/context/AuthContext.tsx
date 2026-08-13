import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';
import { Seller as User } from '../types/listing';

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (token: string, user: User) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(localStorage.getItem('token'));
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      if (!token) {
        setIsLoading(false);
        return;
      }

      try {
        const response = await api.get('/auth/me');
        if (response.data.success) {
          const fetchedUser = response.data.user;
          setUser({
            id: String(fetchedUser.id),
            name: fetchedUser.name,
            avatar: fetchedUser.avatar_url || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200',
            campus: 'Main Campus',
            department: 'Student',
            year: 'Unknown',
            rating: 5.0,
            responseRate: '15 mins',
            joinedDate: new Date(fetchedUser.created_at).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
          });
        }
      } catch (error) {
        console.error('Failed to fetch user:', error);
        localStorage.removeItem('token');
        setToken(null);
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUser();
  }, [token]);

  useEffect(() => {
    const handleUnauthorized = () => {
      logout();
    };
    window.addEventListener('auth:unauthorized', handleUnauthorized);
    return () => window.removeEventListener('auth:unauthorized', handleUnauthorized);
  }, []);

  const login = (newToken: string, loggedInUser: any) => {
    localStorage.setItem('token', newToken);
    setToken(newToken);
    setUser({
      id: String(loggedInUser.id),
      name: loggedInUser.name,
      avatar: loggedInUser.avatar_url || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200',
      campus: 'Main Campus',
      department: 'Student',
      year: 'Unknown',
      rating: 5.0,
      responseRate: '15 mins',
      joinedDate: 'Recently'
    });
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, isAuthenticated: !!user, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
