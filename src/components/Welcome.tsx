import { Text, View } from "react-native";
import AppButton from "./shared/AppButton";
import BrandHeader from "./shared/BrandHeader";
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
    <View className={ui.welcome.container}>
      <BrandHeader />

      <Text className={ui.welcome.tagline}>
        {t("authentification.tagline")}
      </Text>

      <View className={ui.welcome.buttons}>
        <AppButton
          className={`bg-buttonBgPurple ${ui.welcome.button}`}
          labelStyle={ui.welcome.buttonLabel}
          label={t("authentification.signup")}
          onPress={() => router.navigate("/auth/signup")}
        />
        <AppButton
          className={`bg-buttonBgGreen ${ui.welcome.button}`}
          labelStyle={ui.welcome.buttonLabel}
          label={t("authentification.login")}
          onPress={() => router.navigate("/auth/login")}
        />
      </View>
    </View>
  );
};
