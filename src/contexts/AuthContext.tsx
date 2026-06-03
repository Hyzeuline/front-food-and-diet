import { createContext } from "react";

export type TAuthContext = {
  isAuthenticated: boolean;
  isLoading: boolean;
  user: {
    username: string | null;
    email: string | null;
    id: string | null;
  } | null;
  login: (token: string, username: string) => Promise<void>;
  logout: () => Promise<void>;
  updateUser: (data: { username?: string; email?: string }) => void;
};

export const AuthContext = createContext<TAuthContext>({
  isAuthenticated: false,
  isLoading: true,
  user: {
    username: null,
    email: null,
    id: null,
  },
  login: async () => {},
  logout: async () => {},
  updateUser: () => {},
});
