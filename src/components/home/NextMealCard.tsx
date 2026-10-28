import { Text, TouchableOpacity, View } from "react-native";
import { Image } from "expo-image";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { router } from "expo-router";
import { buildOptimizedImageUrl } from "../../utils/menus/buildOptimizedImageUrl";
import { ui } from "../../../constants/theme/styles";
import { colors } from "../../../constants/theme/colors";
import { useNextMeal } from "../../hooks/home/useNextMeal";
import GenerateMenuCard from "./GenerateMenuCard";

const NextMealCard = () => {
  const { t } = useTranslation();
  const { nextMeal, hasMenu } = useNextMeal();

  if (!hasMenu || !nextMeal) {
    return <GenerateMenuCard />;
  }

  return (
    <TouchableOpacity
      className={ui.home.nextMealCard}
      onPress={() => router.navigate("/menu/list")}
    >
      <View className={ui.home.nextMealImage}>
        {nextMeal.imageUrl ? (
          <Image
            source={{ uri: buildOptimizedImageUrl(nextMeal.imageUrl) }}
            contentFit="cover"
            style={{ width: "100%", height: "100%" }}
          />
        ) : (
          <MaterialCommunityIcons
            name="silverware-fork-knife"
            size={24}
            color={colors.iconSecondary}
          />
        )}
      </View>
      <View className={ui.home.nextMealBody}>
        <Text className={ui.home.nextMealType}>
          {t(`menus.${nextMeal.mealType}`)}
        </Text>
        <View className={ui.home.nextMealDishes}>
          {nextMeal.dishes.map(dish => (
            <View key={dish} className={ui.home.nextMealDishRow}>
              <Text className={ui.home.nextMealBullet}>•</Text>
              <Text className={ui.home.nextMealDish}>{dish}</Text>
            </View>
          ))}
        </View>
      </View>
      <Ionicons name="chevron-forward" size={20} color={colors.iconSecondary} />
    </TouchableOpacity>
  );
};

export default NextMealCard;
