"use client";

import { createContext, useContext, useState, useEffect, useCallback } from "react";
import type { User, UserRole } from "@/types/user";

interface AuthContextType {
  user: User | null;
  role: UserRole | null;
  isAuthenticated: boolean;
  login: (email: string, password: string, role: UserRole) => boolean;
  register: (nom: string, email: string, password: string, role: UserRole) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const USERS_KEY = "geopol_users";
const USER_KEY = "geopol_user";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(USER_KEY);
      if (stored) {
        setUser(JSON.parse(stored));
      }
    } catch {
      // Ignore parse errors
    }
  }, []);

  const getUsers = useCallback((): User[] => {
    try {
      const stored = localStorage.getItem(USERS_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  }, []);

  const login = useCallback(
    (email: string, password: string, role: UserRole): boolean => {
      const users = getUsers();
      const found = users.find(
        (u) => u.email === email && u.password === password && u.role === role
      );
      if (!found) return false;
      localStorage.setItem(USER_KEY, JSON.stringify(found));
      setUser(found);
      return true;
    },
    [getUsers]
  );

  const register = useCallback(
    (nom: string, email: string, password: string, role: UserRole): boolean => {
      const users = getUsers();
      if (users.some((u) => u.email === email)) return false;
      const newUser: User = {
        id: crypto.randomUUID(),
        nom,
        email,
        password,
        role,
      };
      users.push(newUser);
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
      localStorage.setItem(USER_KEY, JSON.stringify(newUser));
      setUser(newUser);
      return true;
    },
    [getUsers]
  );

  const logout = useCallback(() => {
    localStorage.removeItem(USER_KEY);
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        role: user?.role ?? null,
        isAuthenticated: !!user,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
