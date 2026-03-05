import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

type Role = "admin" | "student";
type User = { username: string; role: Role };

type AuthContextType = {
  user: User | null;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const raw = localStorage.getItem("auth:user");
    if (!raw) return null;
    try {
      const parsed = JSON.parse(raw) as unknown;
      if (parsed && typeof parsed === "object") {
        const obj = parsed as Record<string, unknown>;
        if (typeof obj.username === "string" && (obj.role === "admin" || obj.role === "student")) {
          return { username: obj.username, role: obj.role } as User;
        }
      }
    } catch {
      // ignore corrupted storage
    }
    return null;
  });

  useEffect(() => {
    if (user) localStorage.setItem("auth:user", JSON.stringify(user));
    else localStorage.removeItem("auth:user");
  }, [user]);

  const login: AuthContextType["login"] = async (username, password) => {
    const usernameValid = /^[A-Za-z0-9_]{1,20}$/.test(username);
    const passwordValid = /^[A-Za-z0-9]{6,}$/.test(password);
    if (!usernameValid || !passwordValid) return false;
    if (username === "admin" && password === "123456") {
      setUser({ username, role: "admin" });
      return true;
    }
    if (username === "student" && password === "123456") {
      setUser({ username, role: "student" });
      return true;
    }
    return false;
  };

  const logout = () => setUser(null);

  const value = useMemo(() => ({ user, login, logout }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
