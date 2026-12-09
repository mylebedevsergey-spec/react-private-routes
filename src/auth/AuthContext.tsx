import { createContext, useContext, useState, type ReactNode } from 'react';

interface AuthValue {
  user: string | null;
  login: (name: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthValue | undefined>(undefined);
const KEY = 'router-demo-user';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<string | null>(() => sessionStorage.getItem(KEY));
  const login = (name: string) => {
    sessionStorage.setItem(KEY, name);
    setUser(name);
  };
  const logout = () => {
    sessionStorage.removeItem(KEY);
    setUser(null);
  };
  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth нужно вызывать внутри <AuthProvider>');
  return ctx;
}
