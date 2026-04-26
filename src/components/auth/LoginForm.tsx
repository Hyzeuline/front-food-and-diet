import { Text, View } from "react-native";
import AppButton from "../AppButton";
import { router } from "expo-router";
import { useTranslation } from "react-i18next";

export const LoginForm = () => {
  const { t } = useTranslation();
  return (
    <View>
      <AppButton
        bg="bg-buttonBgGreen"
        label={t("login")}
        onPress={() => router.navigate("/auth/login")}
      />
    </View>
  );
};
