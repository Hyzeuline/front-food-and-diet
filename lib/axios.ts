import axios from "axios";
import { Platform } from "react-native";
import Constants from "expo-constants";

const getBaseUrl = () => {
  if (!__DEV__) return "https://api.monapp.com"; //à configurer plus tard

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
