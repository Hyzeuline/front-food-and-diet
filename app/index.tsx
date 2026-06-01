import { useTranslation } from "react-i18next";
import { View, Text } from "react-native";
import { ui } from "../constants/theme/styles";
import AppButton from "../src/components/shared/AppButton";
import { Redirect, router } from "expo-router";
import Screen from "../src/components/shared/Screen";
import { useContext } from "react";
import { AuthContext } from "../src/contexts/AuthContext";

const WelcomeScreen = () => {
  const { t } = useTranslation();
  const { isAuthenticated, isLoading } = useContext(AuthContext);

  if (isLoading) return null;
  if (isAuthenticated) return <Redirect href="/home/home" />;

  return (
    <Screen>
      <View className={ui.container}>
        <Text className={ui.h1}> {t("authentification.appName")}</Text>
        <AppButton
          bg="bg-buttonBgPurple"
          label={t("authentification.signup")}
          onPress={() => router.navigate("/auth/signup")}
        />
        <AppButton
          bg="bg-buttonBgGreen"
          label={t("authentification.login")}
          onPress={() => router.navigate("/auth/login")}
        />
      </View>
    </Screen>
  );
};

export default WelcomeScreen;
