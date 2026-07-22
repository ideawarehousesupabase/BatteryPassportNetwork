import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { AppUser } from "@/types";
import { login as loginFn, signUp as signUpFn, updateProfile as updateProfileFn } from "@/lib/auth";

const STORAGE_KEY = "bpn.session.user";

interface AuthContextValue {
  user: AppUser | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signUp: (input: { companyName: string; fullName: string; email: string; password: string }) => Promise<void>;
  logout: () => void;
  updateProfile: (patch: Partial<Pick<AppUser, "companyName" | "fullName" | "email">>) => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setUser(JSON.parse(raw) as AppUser);
    } catch {
      // ignore
    }
    setLoading(false);
  }, []);

  const persist = (u: AppUser | null) => {
    setUser(u);
    if (u) localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
    else localStorage.removeItem(STORAGE_KEY);
  };

  const value: AuthContextValue = {
    user,
    loading,
    login: async (email, password) => {
      const u = await loginFn(email, password);
      persist(u);
    },
    signUp: async (input) => {
      const u = await signUpFn(input);
      persist(u);
    },
    logout: () => persist(null),
    updateProfile: async (patch) => {
      if (!user) throw new Error("Not signed in");
      await updateProfileFn(user.id, patch);
      persist({ ...user, ...patch, email: (patch.email ?? user.email).toLowerCase() });
    },
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}