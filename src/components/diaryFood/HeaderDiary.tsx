import { colors } from "../../../constants/theme/colors";
import { Text, View } from "react-native";
import { useTranslation } from "react-i18next";
import Entypo from "@expo/vector-icons/Entypo";

import AppButton from "../shared/AppButton";
import { ui } from "../../../constants/theme/styles";

interface HeaderDiaryProps {
  onOpenFormMealModal: () => void;
}

export const HeaderDiary = ({ onOpenFormMealModal }: HeaderDiaryProps) => {
  const { t } = useTranslation();

  return (
    <View className={ui.diary.header}>
      <Text className={ui.common.h1}>{t("home.myFoodDairy")}</Text>
      <Text className={`${ui.common.h4} ${ui.diary.headerSubtitle}`}>{t("diary.subtitle")}</Text>
      <AppButton
        distinctStyle={ui.menus.addToDiaryBtn}
        labelStyle={ui.menus.addToDiaryBtnLabel}
        label={t("diary.addMeal")}
        icon={<Entypo name="plus" size={24} color={colors.iconPrimary} />}
        onPress={onOpenFormMealModal}
      />
    </View>
  );
};
