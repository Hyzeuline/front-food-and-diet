import { colors } from "../../../constants/theme/colors";
import { Text, View } from "react-native";
import { useTranslation } from "react-i18next";
import { ui } from "../../../constants/theme/styles";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import Entypo from "@expo/vector-icons/Entypo";
import IconButton from "../shared/IconButton";

type EmptyStateDiaryProps = {
  onAddMeal: () => void;
};

export const EmptyStateDiary = ({ onAddMeal }: EmptyStateDiaryProps) => {
  const { t } = useTranslation();

  return (
    <View className={`${ui.common.container} ${ui.diary.emptyStateWrapper}`}>
      <MaterialIcons name="no-meals" size={48} color={colors.iconSecondary} />
      <Text className={`${ui.common.h3} ${ui.diary.emptyStateText}`}>
        {t("diary.emptyState")}
      </Text>
      <IconButton
        className={ui.diary.headerPlusBtn}
        onPress={onAddMeal}
        accessibilityLabel={t("diary.addMeal")}
        icon={<Entypo name="plus" size={24} color={colors.iconOnAccent} />}
      />
    </View>
  );
};
