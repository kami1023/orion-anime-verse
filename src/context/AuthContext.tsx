
import { createContext, useState, useContext, ReactNode } from "react";
import { User } from "../types/anime";

interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  
  const login = (username: string, password: string) => {
    // Simulate authentication - in a real app, validate credentials against backend
    if (username && password) {
      const mockUser: User = {
        id: "1",
        username,
        email: `${username.toLowerCase()}@example.com`,
        avatar: "https://i.pravatar.cc/150?img=57",
        backgroundImage: "https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?q=80&w=1171&auto=format&fit=crop",
        watchlist: ["1", "3", "4"],
        favorites: ["1", "8"]
      };
      setUser(mockUser);
    }
  };
  
  const logout = () => {
    setUser(null);
  };
  
  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}
