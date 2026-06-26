import axios from "axios";
import { Platform } from "react-native";
import Constants from "expo-constants";
import * as SecureStore from "expo-secure-store";
import { TOKEN_KEY } from "../constants/storageKeys";

const getBaseUrl = () => {
  if (!__DEV__) return process.env.EXPO_PUBLIC_API_URL ?? "";

  const host = Constants.expoConfig?.hostUri?.split(":")[0];
  if (host) return `http://${host}:3000`;

  if (Platform.OS === "android") return "http://10.0.2.2:3000";

  return "http://localhost:3000";
};

export const api = axios.create({
  baseURL: getBaseUrl(),
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(async config => {
  const token = await SecureStore.getItemAsync(TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
