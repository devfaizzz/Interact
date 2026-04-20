/**
 * =============================================
 *  INTERACT – Auth Context
 *  Global authentication state management
 * =============================================
 */

import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load user from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("interact_user");
    if (saved) {
      try {
        setUser(JSON.parse(saved));
      } catch (e) {
        localStorage.removeItem("interact_user");
      }
    }
    setLoading(false);
  }, []);

  // Login function
  const login = async (email) => {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error);
    setUser(data.user);
    localStorage.setItem("interact_user", JSON.stringify(data.user));
    return data.user;
  };

  // Register function
  const register = async (name, email) => {
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error);
    setUser(data.user);
    localStorage.setItem("interact_user", JSON.stringify(data.user));
    return data.user;
  };

  // Refresh user data from server
  const refreshUser = async () => {
    if (!user) return;
    try {
      const res = await fetch(`/api/auth/user/${user.id}`);
      const data = await res.json();
      if (res.ok) {
        setUser(data.user);
        localStorage.setItem("interact_user", JSON.stringify(data.user));
      }
    } catch (e) {
      console.error("Failed to refresh user:", e);
    }
  };

  // Logout function
  const logout = () => {
    setUser(null);
    localStorage.removeItem("interact_user");
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, login, register, logout, refreshUser, setUser }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}
