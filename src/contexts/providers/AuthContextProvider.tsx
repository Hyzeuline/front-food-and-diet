import { useState, useEffect, type ReactNode } from "react";
import { AuthContext } from "../AuthContext";
import * as SecureStore from "expo-secure-store";
import { jwtDecode } from "jwt-decode";
import { TOKEN_KEY } from "../../../constants/storageKeys";

type TTokenPayload = {
  id: string;
  email: string;
  username: string;
};

export type TAuthState = {
  isAuthenticated: boolean;
  isLoading: boolean;
  user: {
    id: string;
    username: string;
    email: string;
  } | null;
};

type TProps = {
  children: ReactNode;
};

const AuthContextProvider = ({ children }: TProps) => {
  const [authState, setAuthState] = useState<TAuthState>({
    isAuthenticated: false,
    isLoading: true,
    user: null,
  });

  useEffect(() => {
    const loadToken = async () => {
      try {
        const token = await SecureStore.getItemAsync(TOKEN_KEY);
        if (token) {
          const { username, email, id } = jwtDecode<TTokenPayload>(token);
          setAuthState({
            isAuthenticated: true,
            isLoading: false,
            user: { id, username, email },
          });
        }
      } catch (error) {
        await SecureStore.deleteItemAsync(TOKEN_KEY);
      } finally {
        setAuthState(prev => ({ ...prev, isLoading: false }));
      }
    };
    loadToken();
  }, []);

  const login = async (token: string) => {
    const { id, username, email } = jwtDecode<TTokenPayload>(token);
    await SecureStore.setItemAsync(TOKEN_KEY, token);
    setAuthState({
      isAuthenticated: true,
      isLoading: false,
      user: { id, username, email },
    });
  };

  const logout = async () => {
    await SecureStore.deleteItemAsync(TOKEN_KEY);
    setAuthState({ isAuthenticated: false, isLoading: false, user: null });
  };

  const updateUser = (data: { username?: string; email?: string }) => {
    setAuthState(prev => ({
      ...prev,
      user: prev.user ? { ...prev.user, ...data } : null,
    }));
  };

  return (
    <AuthContext.Provider value={{ ...authState, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContextProvider;
