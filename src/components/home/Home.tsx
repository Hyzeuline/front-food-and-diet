import { ScrollView, Text, View } from "react-native";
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

      <ScrollView
        className="flex-1"
        contentContainerClassName={ui.home.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text className={ui.home.title} accessibilityRole="header">
          {t("home.helloUser", { username: user?.username })}
        </Text>

        <NutritionCard />

        <HomeActionsCard />

        <Text className={ui.home.sectionLabel}>{t("home.nextMeal").toUpperCase()}</Text>
        <NextMealCard />
      </ScrollView>
    </View>
  );
};
