import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, AuthContextType, AuthProviderProps } from '../types';
import { SEEDED_USERS } from '../data/seedData';
import { loadUsers, saveUsers, getCurrentUser, setCurrentUser } from '../utils/storage';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [users, setUsers] = useState<User[]>(() => loadUsers(SEEDED_USERS));
  const [user, setUser] = useState<User | null>(() => getCurrentUser());

  // Initialize users in storage if not present
  useEffect(() => {
    const stored = localStorage.getItem('cmt_users');
    if (!stored) {
      saveUsers(SEEDED_USERS);
    }
  }, []);

  const signIn = (userId: string) => {
    const selectedUser = users.find(u => u.userId === userId);
    if (selectedUser) {
      setUser(selectedUser);
      setCurrentUser(selectedUser);
    }
  };

  const signOut = () => {
    setUser(null);
    setCurrentUser(null);
  };

  const updateUser = (userId: string, updates: Partial<User>) => {
    setUsers(prevUsers => {
      const updatedUsers = prevUsers.map(u =>
        u.userId === userId ? { ...u, ...updates } : u
      );
      saveUsers(updatedUsers);
      
      // Update current user if they're the one being updated
      if (user?.userId === userId) {
        const updatedUser = { ...user, ...updates };
        setUser(updatedUser);
        setCurrentUser(updatedUser);
      }
      
      return updatedUsers;
    });
  };

  return (
    <AuthContext.Provider value={{ user, users, signIn, signOut, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

