import { colors } from "../../../constants/theme/colors";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { useTranslation } from "react-i18next";
import { ui } from "../../../constants/theme/styles";
import { MEAL_CONFIG } from "../../config/mealConfig";
import Entypo from "@expo/vector-icons/Entypo";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";

type MealType = "breakfast" | "lunch" | "dinner";

type CardMenuProps = {
  type: MealType;
  dishes: string[];
  imageUrl: string | null;
  onAddToDiary: () => void;
};

export const CardMenu = ({
  type,
  dishes,
  imageUrl,
  onAddToDiary,
}: CardMenuProps) => {
  const { t } = useTranslation();
  const { iconCircleBg, icon, labelKey } = MEAL_CONFIG[type];
  const mealName = t(labelKey);

  return (
    <View className={ui.common.card}>
      <View className={ui.menus.cardBody}>
        <View className={ui.menus.photoSlot}>
          {imageUrl ? (
            <View className={ui.menus.photoBox}>
              <Image
                testID="card-image"
                source={{ uri: imageUrl }}
                className={ui.menus.photoImage}
                resizeMode="cover"
                style={{ transform: [{ scale: 1.4 }] }}
              />
            </View>
          ) : (
            <View className={ui.menus.photoBoxEmpty}>
              <MaterialCommunityIcons
                name="silverware-fork-knife"
                size={28}
                color={colors.iconSecondary}
              />
            </View>
          )}
        </View>
        <View className={ui.menus.cardRight}>
          <View className={ui.menus.cardTopRow}>
            <View className={`${ui.common.cardIconCircle} ${iconCircleBg}`}>{icon}</View>
            <Text className={ui.common.h3}>{mealName}</Text>
            <TouchableOpacity
              className={ui.menus.plusBtn}
              onPress={onAddToDiary}
              accessibilityLabel={t("menus.addToDiary")}
            >
              <Entypo name="plus" size={20} color={colors.iconOnAccent} />
            </TouchableOpacity>
          </View>
          <View className={ui.menus.cardDishes}>
            {dishes.map((dish, index) => (
              <View key={index} className={ui.menus.cardDishItem}>
                <Text className={ui.menus.cardBullet}>◦</Text>
                <Text className={ui.menus.cardDishText}>{dish}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>
    </View>
  );
};
