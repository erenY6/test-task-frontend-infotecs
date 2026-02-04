import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { tokenStorage } from "../../shared/lib/auth/token";

type AuthContextValue = {
  token: string | null;
  isAuth: boolean;
  setToken: (token: string | null) => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [token, setTokenState] = useState<string | null>(null);

  useEffect(() => {
    // проверка при любом обновлении/перезагрузке
    setTokenState(tokenStorage.get());
  }, []);

  const setToken = (next: string | null) => {
    if (next) tokenStorage.set(next);
    else tokenStorage.clear();
    setTokenState(next);
  };

  const value = useMemo(
    () => ({ token, isAuth: Boolean(token), setToken }),
    [token],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
