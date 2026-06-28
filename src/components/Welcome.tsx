import { Text, View } from "react-native";
import AppButton from "./shared/AppButton";
import { Redirect, router } from "expo-router";
import { ui } from "../../constants/theme/styles";
import { useTranslation } from "react-i18next";
import { useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";

export const Welcome = () => {
  const { t } = useTranslation();
  const { isAuthenticated, isLoading } = useContext(AuthContext);

  if (isLoading) return null;
  if (isAuthenticated) return <Redirect href="/home" />;

  return (
    <View className={ui.common.container}>
      <Text className={ui.common.h1}> {t("authentification.appName")}</Text>
      <AppButton
        distinctStyle="bg-buttonBgPurple"
        label={t("authentification.signup")}
        onPress={() => router.navigate("/auth/signup")}
      />
      <AppButton
        distinctStyle="bg-buttonBgGreen"
        label={t("authentification.login")}
        onPress={() => router.navigate("/auth/login")}
      />
    </View>
  );
};
