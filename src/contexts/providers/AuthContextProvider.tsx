import { useState, useEffect, type ReactNode } from "react";
import { AuthContext } from "../AuthContext";
import * as SecureStore from "expo-secure-store";
import { jwtDecode } from "jwt-decode";

type TTokenPayload = {
  id: string;
  email: string;
  username: string;
};

type TProps = {
  children: ReactNode;
};

const AuthContextProvider = ({ children }: TProps) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [username, setUsername] = useState<string | null>(null);

  useEffect(() => {
    const loadToken = async () => {
      try {
        const token = await SecureStore.getItemAsync("token");
        if (token) {
          const { username } = jwtDecode<TTokenPayload>(token);
          setIsAuthenticated(true);
          setUsername(username);
        }
      } finally {
        setIsLoading(false);
      }
    };
    loadToken();
  }, []);

  const login = async (token: string, username: string) => {
    await SecureStore.setItemAsync("token", token);
    setIsAuthenticated(true);
    setUsername(username);
  };

  const logout = async () => {
    await SecureStore.deleteItemAsync("token");
    setIsAuthenticated(false);
    setUsername(null);
  };

  return (
    <AuthContext.Provider
      value={{ isAuthenticated, isLoading, username, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContextProvider;
