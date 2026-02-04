
import { User } from "../types";

const STORAGE_KEY = 'nexus_users';
const SESSION_KEY = 'nexus_session';

const getUsers = (): any[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Failed to parse users from localStorage:", error);
    return [];
  }
};

export const signUp = async (name: string, email: string, password: string): Promise<User> => {
  const users = getUsers();
  if (users.find(u => u.email === email)) {
    throw new Error('This email is already registered.');
  }
  
  const newUser = { id: Math.random().toString(36).substring(2, 11), name, email, password };
  users.push(newUser);
  
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
    const userToReturn = { id: newUser.id, name, email };
    localStorage.setItem(SESSION_KEY, JSON.stringify(userToReturn));
    return userToReturn;
  } catch (error) {
    throw new Error('Failed to save user data. Storage might be full.');
  }
};

export const signIn = async (email: string, password: string): Promise<User> => {
  const users = getUsers();
  const user = users.find(u => u.email === email && u.password === password);
  
  if (!user) {
    throw new Error('Invalid email or password. Please try again.');
  }
  
  const userToReturn = { id: user.id, name: user.name, email: user.email };
  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify(userToReturn));
    return userToReturn;
  } catch (error) {
    throw new Error('Failed to create session.');
  }
};

export const signOut = () => {
  try {
    localStorage.removeItem(SESSION_KEY);
  } catch (error) {
    console.error("Sign out error:", error);
  }
};

export const getCurrentUser = (): User | null => {
  try {
    const data = localStorage.getItem(SESSION_KEY);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    return null;
  }
};
