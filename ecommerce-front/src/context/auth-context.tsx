"use client";

import { api } from "@/data/api";
import {
  ReactNode,
  createContext,
  useContext,
  useState,
  useEffect,
  useMemo,
  useCallback,
} from "react";
import { useRouter } from "next/navigation";

export interface User {
  id: string;
  role: string;
  name: string;
  email: string;
  document: string;
  password: string;
  createdAt: string;
}
type CreateAccount = {
  name: string;
  email: string;
  document: string;
  password: string;
};

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  createAccount: (data: CreateAccount) => void;
  authenticate: (email: string, password: string) => void;
  logout: () => void;
}

const AuthContext = createContext({} as AuthContextType);

export function AuthProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [token, setToken] = useState<string | null>(() => {
    return typeof window !== "undefined" ? localStorage.getItem("token") : null;
  });
  const [user, setUser] = useState<User | null>(null);

  const isAuthenticated = useMemo(() => !!user, [user]);

  const logout = useCallback(() => {
    localStorage.removeItem("token");
    setUser(null);
  }, []);

  const getUserData = useCallback(async () => {
    const response = await api("/account", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      logout();
      return;
    }

    const userData: User = await response.json();
    setUser(userData);
  }, [logout, token]);

  useEffect(() => {
    if (!token) return;

    async function fetchUser() {
      await getUserData();
    }

    fetchUser();
  }, [token, getUserData]);

  async function authenticate(email: string, password: string) {
    const response = await api("/auth", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });
    console.log("response", response);
    if (!response.ok) {
      throw new Error("Erro ao fazer login");
    }

    const dataRes: { accessToken: string } = await response.json();

    localStorage.setItem("token", dataRes.accessToken);
    setToken(dataRes.accessToken);
    router.push("/");
  }

  async function createAccount(data: CreateAccount) {
    const response = await api("/account", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error("Erro ao fazer login");
    }

    authenticate(data.email, data.password);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated,
        createAccount,
        authenticate,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
