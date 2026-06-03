import { Stack } from "expo-router";
import "../global.css";
import "../lib/i18n";
import {
  useFonts,
  Quicksand_400Regular,
  Quicksand_700Bold,
} from "@expo-google-fonts/quicksand";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { colors } from "../constants/theme/colors";
import AuthContextProvider from "../src/contexts/providers/AuthContextProvider";
import Toast from "react-native-toast-message";
import { toastConfig } from "../src/components/shared/SnackBar";

const queryClient = new QueryClient();

const RootLayout = () => {
  const [fontsLoaded] = useFonts({
    Quicksand_400Regular,
    Quicksand_700Bold,
  });

  if (!fontsLoaded) return null;

  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <AuthContextProvider>
          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: colors.background },
            }}
          />
        </AuthContextProvider>
      </QueryClientProvider>
      <Toast config={toastConfig} />
    </SafeAreaProvider>
  );
};

export default RootLayout;
