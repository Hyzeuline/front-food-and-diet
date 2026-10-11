import { colors } from "../../../constants/theme/colors";
import { Text, View } from "react-native";
import { useTranslation } from "react-i18next";
import Entypo from "@expo/vector-icons/Entypo";

import { ui } from "../../../constants/theme/styles";
import IconButton from "../shared/IconButton";

interface HeaderDiaryProps {
  onOpenFormMealModal: () => void;
}

export const HeaderDiary = ({ onOpenFormMealModal }: HeaderDiaryProps) => {
  const { t } = useTranslation();

  return (
    <View className={ui.diary.header}>
      <View className={ui.diary.headerText}>
        <Text className={ui.diary.headerTitle} accessibilityRole="header">{t("home.myFoodDairy")}</Text>
        <Text className={ui.diary.headerSubtitle}>{t("diary.subtitle")}</Text>
      </View>
      <IconButton
        className={ui.diary.headerPlusBtn}
        onPress={onOpenFormMealModal}
        accessibilityLabel={t("diary.addMeal")}
        icon={<Entypo name="plus" size={24} color={colors.iconOnAccent} />}
      />
    </View>
  );
};
