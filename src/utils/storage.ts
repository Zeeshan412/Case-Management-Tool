import { User } from '../types';

const STORAGE_KEY_USERS = 'cmt_users';
const STORAGE_KEY_CURRENT_USER = 'cmt_current_user';

/**
 * Load users from localStorage, falling back to seeded users if not found
 */
export const loadUsers = (fallbackUsers: User[]): User[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY_USERS);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Error loading users from storage:', error);
  }
  return fallbackUsers;
};

/**
 * Save users to localStorage
 */
export const saveUsers = (users: User[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(users));
  } catch (error) {
    console.error('Error saving users to storage:', error);
  }
};

/**
 * Get current user from localStorage
 */
export const getCurrentUser = (): User | null => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY_CURRENT_USER);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Error loading current user from storage:', error);
  }
  return null;
};

/**
 * Save current user to localStorage
 */
export const setCurrentUser = (user: User | null): void => {
  try {
    if (user) {
      localStorage.setItem(STORAGE_KEY_CURRENT_USER, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEY_CURRENT_USER);
    }
  } catch (error) {
    console.error('Error saving current user to storage:', error);
  }
};

