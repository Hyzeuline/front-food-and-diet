import { Image, Text, View } from "react-native";
import { useTranslation } from "react-i18next";
import {
  MaterialCommunityIcons,
  Octicons,
  FontAwesome,
} from "@expo/vector-icons";
import { shadows, ui } from "../../../constants/theme/styles";
import AppButton from "../shared/AppButton";

type MealType = "breakfast" | "lunch" | "dinner";

type CardMenuProps = {
  type: MealType;
  title: string;
  dishes: string[];
  imageUrl: string | null;
  onAddToJournal: () => void;
};

const MEAL_CONFIG: Record<
  MealType,
  { iconCircleBg: string; icon: React.ReactNode }
> = {
  breakfast: {
    iconCircleBg: "bg-buttonBgGreen",
    icon: (
      <MaterialCommunityIcons name="weather-sunset" size={24} color="black" />
    ),
  },
  lunch: {
    iconCircleBg: "bg-background",
    icon: <Octicons name="sun" size={24} color="black" />,
  },
  dinner: {
    iconCircleBg: "bg-buttonBgPurple",
    icon: <FontAwesome name="moon-o" size={24} color="black" />,
  },
};

export const CardMenu = ({
  type,
  title,
  dishes,
  imageUrl,
  onAddToJournal,
}: CardMenuProps) => {
  const { t } = useTranslation();
  const { iconCircleBg, icon } = MEAL_CONFIG[type];

  return (
    <View className={ui.menus.card}>
      <View className={ui.menus.cardHeader}>
        <View className={`${ui.menus.cardIconCircle} ${iconCircleBg}`}>
          {icon}
        </View>
        <Text className={ui.common.h3}>{title}</Text>
      </View>
      <View className={ui.menus.cardContent}>
        <View className={ui.menus.cardDishes}>
          {dishes.map((dish, index) => (
            <View key={index} className={ui.menus.cardDishItem}>
              <Text className={ui.menus.cardBullet}>•</Text>
              <Text className={ui.menus.cardDishText}>{dish}</Text>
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
        distinctStyle={ui.menus.addToJournalBtn}
        labelStyle={ui.menus.addToJournalBtnLabel}
        label={t("menus.addToJournal")}
        onPress={onAddToJournal}
      />
    </View>
  );
};
