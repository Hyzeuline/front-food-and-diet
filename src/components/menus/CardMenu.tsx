import { colors } from "../../../constants/theme/colors";
import { Image, Text, View } from "react-native";
import { useTranslation } from "react-i18next";
import { ui } from "../../../constants/theme/styles";
import { MEAL_CONFIG } from "../../config/mealConfig";
import AppButton from "../shared/AppButton";
import Card from "../shared/Card";
import Entypo from "@expo/vector-icons/Entypo";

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

  return (
    <Card icon={icon} iconCircleBg={iconCircleBg} title={t(labelKey)}>
      <View className={ui.common.cardContent}>
        <View className={ui.menus.cardDishes}>
          {dishes.map((dish, index) => (
            <View key={index} className={ui.menus.cardDishItem}>
              <Text className={ui.menus.cardBullet}>•</Text>
              <Text className={ui.common.cardDishText}>{dish}</Text>
            </View>
          ))}
        </View>
        {imageUrl && (
          <View className={ui.menus.cardImage}>
            <Image
              testID="card-image"
              source={{ uri: imageUrl }}
              className="w-full h-full"
              resizeMode="cover"
              style={{ transform: [{ scale: 1.35 }] }}
            />
          </View>
        )}
      </View>
      <AppButton
        distinctStyle={ui.menus.addToDiaryBtn}
        labelStyle={ui.menus.addToDiaryBtnLabel}
        label={t("menus.addToDiary")}
        icon={<Entypo name="plus" size={24} color={colors.iconPrimary} />}
        onPress={onAddToDiary}
      />
    </Card>
  );
};
