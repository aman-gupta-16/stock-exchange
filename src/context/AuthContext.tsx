'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '@/types';
import { api } from '@/services/api';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string) => Promise<void>;
  register: (name: string, email: string) => Promise<void>;
  logout: () => void;
  refreshUser: () => Promise<void>; // To update balance etc.
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check local storage for logged in user ID on mount
    const storedUserId = typeof window !== 'undefined' ? localStorage.getItem('currentUserId') : null;
    if (storedUserId) {
        // We'll add a helper in api to get user by ID, or just find in list
        // For now, let's assume we can fetch it.
        // Or better, let's just use the persistence in api service.
        checkUser(storedUserId);
    } else {
        setLoading(false);
    }
  }, []);

  const checkUser = async (userId: string) => {
      try {
          const users = await api.auth.getUsers();
          const found = users.find(u => u.id === userId);
          if (found) {
              setUser(found);
          } else {
              localStorage.removeItem('currentUserId');
          }
      } catch (err) {
          console.error(err);
      } finally {
          setLoading(false);
      }
  };

  const login = async (email: string) => {
    const user = await api.auth.login(email);
    if (user) {
        setUser(user);
        localStorage.setItem('currentUserId', user.id);
    } else {
        throw new Error('User not found');
    }
  };

  const register = async (name: string, email: string) => {
      const user = await api.auth.register(name, email);
      setUser(user);
      localStorage.setItem('currentUserId', user.id);
  }

  const logout = () => {
    setUser(null);
    localStorage.removeItem('currentUserId');
  };

    const refreshUser = async () => {
        if (user) {
             const users = await api.auth.getUsers();
             const found = users.find(u => u.id === user.id);
             if (found) setUser(found);
        }
    }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
