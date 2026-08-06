import { Stack } from "expo-router";
import "../global.css";
import "../lib/i18n";
import {
  useFonts,
  Quicksand_400Regular,
  Quicksand_700Bold,
} from "@expo-google-fonts/quicksand";
import {
  Poppins_400Regular,
  Poppins_700Bold,
} from "@expo-google-fonts/poppins";
import { QueryClient } from "@tanstack/react-query";
import { PersistQueryClientProvider } from "@tanstack/react-query-persist-client";
import { createAsyncStoragePersister } from "@tanstack/query-async-storage-persister";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { colors } from "../constants/theme/colors";
import AuthContextProvider from "../src/contexts/providers/AuthContextProvider";
import Toast from "react-native-toast-message";
import { toastConfig } from "../src/components/shared/SnackBar";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      gcTime: Infinity,
    },
  },
});

const asyncStoragePersister = createAsyncStoragePersister({
  storage: AsyncStorage,
});

const RootLayout = () => {
  const [fontsLoaded] = useFonts({
    Quicksand_400Regular,
    Quicksand_700Bold,
    Poppins_400Regular,
    Poppins_700Bold,
  });

  if (!fontsLoaded) return null;

  return (
    <SafeAreaProvider>
      <PersistQueryClientProvider
        client={queryClient}
        persistOptions={{
          persister: asyncStoragePersister,
          maxAge: Infinity,
          dehydrateOptions: {
            shouldDehydrateQuery: (query) =>
              query.queryKey[0] === "menu" ||
              query.queryKey[0] === "menu-generated-at",
          },
        }}
      >
        <AuthContextProvider>
          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: colors.background },
            }}
          />
        </AuthContextProvider>
      </PersistQueryClientProvider>
      <Toast config={toastConfig} />
    </SafeAreaProvider>
  );
};

export default RootLayout;
