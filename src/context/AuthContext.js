'use client';
import { createContext, useContext, useEffect, useState } from 'react';
import { fetchAPI } from '@/lib/api';
import { authClient } from '@/lib/auth-client';
import { useRouter } from 'next/navigation';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const checkUserSession = async () => {
    try {
      setLoading(true);
      const data = await fetchAPI('/auth/me');
      if (data && data.user) {
        setUser(data.user);
      } else {
        setUser(null);
      }
    } catch (error) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkUserSession();
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const data = await fetchAPI('/auth/login', {
        method: 'POST',
        body: { email, password }
      });
      setUser(data.user);
      router.push('/dashboard');
      return data.user;
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const register = async (name, email, image, password) => {
    setLoading(true);
    try {
      const data = await fetchAPI('/auth/register', {
        method: 'POST',
        body: { name, email, image, password }
      });
      setUser(data.user);
      router.push('/dashboard');
      return data.user;
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    setLoading(true);
    try {
      await fetchAPI('/auth/logout', { method: 'POST' });
      await authClient.signOut();
      setUser(null);
      router.push('/login');
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      setLoading(false);
    }
  };

  const updateProfile = async (name, image) => {
    setLoading(true);
    try {
      const data = await fetchAPI('/auth/profile', {
        method: 'PUT',
        body: { name, image }
      });
      setUser(data.user);
      return data.user;
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider value={{ user, setUser, loading, checkUserSession, login, register, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
