
import React, { useState, useContext, createContext, ReactNode, useEffect } from 'react';
import { apiPost, apiPut } from "@/services/api";
import { User } from '@/types';
import { toast } from 'sonner';

interface AuthContextType {
  user: User | null;
  // return the user on success so callers can react (e.g. redirect by role)
  login: (email: string, password: string) => Promise<User>;
  register: (name: string, email: string, password: string) => Promise<User>;
  logout: () => void;
  isAuthenticated: boolean;
  updateProfile: (updatedData: { name: string; email: string; avatar?: string }) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

  const checkUser = () => {
    const savedUser = localStorage.getItem("currentUser");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsAuthenticated(true);
    }
  };

  // Al montar el componente, restaurar la sesión desde localStorage
  useEffect(() => {
    checkUser();
  }, []);

  const login = async (email: string, password: string) => {
    // Backend returns a simple LoginResponse object (no token): { id, name, email, role, avatar }
    const response = await apiPost("/api/auth/login", { email, password });
    // If the request failed, apiPost will throw and the caller will catch it
    if (response && response.email) {
      // Normalize role to frontend UserRole ('admin'|'vendedor'|'cliente')
      const roleRaw = typeof response.role === 'string' ? response.role : String(response.role);
      const role = roleRaw.toLowerCase();
      const user: any = {
        id: String(response.id),
        name: response.name,
        email: response.email,
        role,
        avatar: response.avatar || undefined,
        createdAt: response.createdAt || new Date().toISOString(),
      };
      localStorage.setItem("currentUser", JSON.stringify(user));
      setUser(user);
      setIsAuthenticated(true);
      return user;
    }
    throw new Error("Respuesta de login inválida");
  };

  const register = async (name: string, email: string, password: string) => {
    // Register returns the created user as LoginResponse
    const response = await apiPost("/api/auth/register", { name, email, password });
    if (response && response.email) {
      const roleRaw = typeof response.role === 'string' ? response.role : String(response.role);
      const role = roleRaw.toLowerCase();
      const user: any = {
        id: String(response.id),
        name: response.name,
        email: response.email,
        role,
        avatar: response.avatar || undefined,
        createdAt: response.createdAt || new Date().toISOString(),
      };
      localStorage.setItem("currentUser", JSON.stringify(user));
      setUser(user);
      setIsAuthenticated(true);
      toast.success("¡Usuario registrado con éxito!");
      return user;
    }
    throw new Error("Respuesta de registro inválida");
  };

  const logout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("currentUser");
    setUser(null);
    setIsAuthenticated(false);
  };

  const updateProfile = async (updatedData: { name: string; email: string; avatar?: string }) => {
    if (!user) {
      throw new Error("Usuario no autenticado");
    }
    try {
      // Call the backend update endpoint
      const response = await apiPut("/api/auth/profile", {
        name: updatedData.name,
        email: updatedData.email,
        // password stays as is unless explicitly changed
      });
      // Update local user state with new data
      const updatedUser: User = {
        ...user,
        name: updatedData.name,
        email: updatedData.email,
        avatar: updatedData.avatar,
      };
      localStorage.setItem("currentUser", JSON.stringify(updatedUser));
      setUser(updatedUser);
      setIsAuthenticated(true); // Asegurar que sigue autenticado
    } catch (error) {
      // Si falla la actualización, mantener el usuario autenticado localmente
      console.error("Error updating profile:", error);
      throw error;
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isAuthenticated, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
