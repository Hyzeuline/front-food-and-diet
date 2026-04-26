import { useTranslation } from "react-i18next";
import { View, Text } from "react-native";
import { ui } from "../constants/theme/styles";
import AppButton from "../src/components/AppButton";
import { router } from "expo-router";

const HomeScreen = () => {
  const { t } = useTranslation();
  return (
    <View className={ui.container}>
      <Text className={ui.h1}> {t("welcome")}</Text>
      <AppButton
        bg="bg-buttonBgPurple"
        label={t("signup")}
        onPress={() => router.navigate("/auth/signup")}
      />
      <AppButton
        bg="bg-buttonBgGreen"
        label={t("login")}
        onPress={() => router.navigate("/auth/login")}
      />
    </View>
  );
};

export default HomeScreen;
