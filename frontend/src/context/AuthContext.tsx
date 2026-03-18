import React, { createContext, useContext, useState, useEffect } from "react";

export type UserRole = "candidate" | "employer" | null;

interface User {
  id: string;
  _id?: string;
  email: string;
  role: UserRole;
  name?: string;
}

interface AuthContextType {
  user: User | null;
  login: (id: string, email: string, role: UserRole, name?: string) => void;
  logout: () => void;
  isAuthenticated: boolean;
  unreadCount: number;
  addNotification: () => void;
  clearNotifications: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem("jobvista_user");
    return saved ? JSON.parse(saved) : null;
  });
  const [unreadCount, setUnreadCount] = useState(() => {
    const saved = localStorage.getItem("jobvista_notify_count");
    return saved ? parseInt(saved) : 0;
  });

  // No need for initialization useEffect anymore
  useEffect(() => {
    // Only used for complex side effects now if needed
  }, []);

  const login = (id: string, email: string, role: UserRole, name?: string) => {
    const newUser = { id, _id: id, email, role, name };
    setUser(newUser);
    localStorage.setItem("jobvista_user", JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    setUnreadCount(0);
    localStorage.removeItem("jobvista_user");
    localStorage.removeItem("jobvista_notify_count");
  };

  const addNotification = () => {
    setUnreadCount(prev => {
      const newCount = prev + 1;
      localStorage.setItem("jobvista_notify_count", newCount.toString());
      return newCount;
    });
  };

  const clearNotifications = () => {
    setUnreadCount(0);
    localStorage.removeItem("jobvista_notify_count");
  };

  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated, unreadCount, addNotification, clearNotifications }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
