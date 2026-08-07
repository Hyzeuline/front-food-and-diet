import { Text, View } from "react-native";
import { useTranslation } from "react-i18next";
import { useContext } from "react";
import { AuthContext } from "../../contexts/AuthContext";
import { ui } from "../../../constants/theme/styles";
import NutritionCard from "./NutritionCard";
import NextMealCard from "./NextMealCard";
import HomeHeader from "./HomeHeader";
import HomeActionsCard from "./HomeActionsCard";

export const Home = () => {
  const { t } = useTranslation();
  const { user } = useContext(AuthContext);

  return (
    <View className={ui.home.container}>
      <HomeHeader />

      <View className={ui.home.centerBlock}>
        <Text className={ui.home.title}>
          {t("home.helloUser", { username: user?.username })}
        </Text>

        <NutritionCard />

        <HomeActionsCard />

        <View className={ui.home.nextMealSection}>
          <Text className={ui.home.sectionLabel}>{t("home.nextMeal").toUpperCase()}</Text>
          <NextMealCard />
        </View>
      </View>
    </View>
  );
};
