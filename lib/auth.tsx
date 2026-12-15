"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Profile = {
  email: string;
  name: string;
  avatar: string;
};

type AuthCtx = {
  user: Profile | null;
  ready: boolean;
  login: (email: string, password: string, name?: string) => { ok: boolean; error?: string };
  register: (email: string, password: string, name: string) => { ok: boolean; error?: string };
  logout: () => void;
};

const KEY = "mineshaft_session";
const USERS_KEY = "mineshaft_users";

const AuthContext = createContext<AuthCtx | null>(null);

function loadUsers(): Record<string, { password: string; name: string }> {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || "{}");
  } catch {
    return {};
  }
}

function saveUsers(u: Record<string, { password: string; name: string }>) {
  localStorage.setItem(USERS_KEY, JSON.stringify(u));
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<Profile | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setUser(JSON.parse(raw));
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);

  const persist = (p: Profile | null) => {
    setUser(p);
    if (p) localStorage.setItem(KEY, JSON.stringify(p));
    else localStorage.removeItem(KEY);
  };

  const login = useCallback((email: string, password: string, name?: string) => {
    const e = email.trim().toLowerCase();
    if (!e || !password) return { ok: false, error: "Email et mot de passe requis." };
    const users = loadUsers();
    if (!users[e]) {
      if (!name && password.length < 4) return { ok: false, error: "Compte inconnu. Crée un compte." };
      users[e] = { password, name: name || e.split("@")[0] };
      saveUsers(users);
    } else if (users[e].password !== password) {
      return { ok: false, error: "Mot de passe incorrect." };
    }
    const n = users[e].name;
    persist({ email: e, name: n, avatar: n.charAt(0).toUpperCase() });
    return { ok: true };
  }, []);

  const register = useCallback((email: string, password: string, name: string) => {
    const e = email.trim().toLowerCase();
    if (!e || !password || !name.trim()) return { ok: false, error: "Tous les champs sont requis." };
    if (password.length < 4) return { ok: false, error: "Mot de passe trop court (4+)." };
    const users = loadUsers();
    if (users[e]) return { ok: false, error: "Cet email est déjà utilisé." };
    users[e] = { password, name: name.trim() };
    saveUsers(users);
    persist({ email: e, name: name.trim(), avatar: name.trim().charAt(0).toUpperCase() });
    return { ok: true };
  }, []);

  const logout = useCallback(() => {
    persist(null);
  }, []);

  const value = useMemo(
    () => ({ user, ready, login, register, logout }),
    [user, ready, login, register, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth outside AuthProvider");
  return ctx;
}
