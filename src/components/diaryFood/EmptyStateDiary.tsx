import { colors } from "../../../constants/theme/colors";
import { Text, TouchableOpacity, View } from "react-native";
import { useTranslation } from "react-i18next";
import { ui } from "../../../constants/theme/styles";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import Entypo from "@expo/vector-icons/Entypo";

type EmptyStateDiaryProps = {
  onAddMeal: () => void;
};

export const EmptyStateDiary = ({ onAddMeal }: EmptyStateDiaryProps) => {
  const { t } = useTranslation();

  return (
    <TouchableOpacity onPress={onAddMeal} activeOpacity={0.8} accessibilityLabel={t("diary.addMeal")}>
      <View className={ui.diary.emptyStateCard}>
      <View className={`${ui.common.modalIconBadge} bg-iconBoxBg`}>
        <MaterialIcons name="no-meals" size={28} color={colors.textAccent} />
      </View>
      <Text className={`${ui.common.h3} ${ui.diary.emptyStateText}`}>
        {t("diary.emptyState")}
      </Text>
      <View className={ui.diary.headerPlusBtn}>
        <Entypo name="plus" size={24} color={colors.iconOnAccent} />
      </View>
      </View>
    </TouchableOpacity>
  );
};
