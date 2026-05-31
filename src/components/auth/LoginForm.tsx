import { View } from "react-native";
import AppButton from "../shared/AppButton";
import { router } from "expo-router";
import { useTranslation } from "react-i18next";
import { ui } from "../../../constants/theme/styles";

export const LoginForm = () => {
  const { t } = useTranslation();
  return (
    <View className={ui.container}>
      <AppButton
        bg="bg-buttonBgGreen"
        label={t("authentification.login")}
        onPress={() => router.navigate("/auth/login")}
      />
    </View>
  );
};
