import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import api from "../lib/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  async function bootstrap() {
    setLoading(true);
    const token = localStorage.getItem("pc_token");
    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }
    try {
      const res = await api.get("/auth/me");
      setUser(res.data.user);
    } catch (e) {
      localStorage.removeItem("pc_token");
      setUser(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { bootstrap(); }, []);

  async function login(email, password) {
    const res = await api.post("/auth/login", { email, password });
    localStorage.setItem("pc_token", res.data.token);
    await bootstrap();
    return res.data;
  }

  async function register(payload) {
    const res = await api.post("/auth/register", payload);
    localStorage.setItem("pc_token", res.data.token);
    await bootstrap();
    return res.data;
  }

  function logout() {
    localStorage.removeItem("pc_token");
    setUser(null);
  }

  const value = useMemo(() => ({ user, loading, login, register, logout, refresh: bootstrap }), [user, loading]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
