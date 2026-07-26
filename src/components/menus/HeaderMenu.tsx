import { colors } from "../../../constants/theme/colors";
import { Text, View } from "react-native";
import { useTranslation } from "react-i18next";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import AppButton from "../shared/AppButton";
import { ui } from "../../../constants/theme/styles";

interface HeaderMenuProps {
  onOpenFilterModal: () => void;
  onOpenRegenerateModal: () => void;
}

export const HeaderMenu = ({
  onOpenRegenerateModal,
  onOpenFilterModal,
}: HeaderMenuProps) => {
  const { t } = useTranslation();

  return (
    <View className={ui.menus.header}>
      <Text className={ui.common.h1}>{t("menus.weekTitle")}</Text>
      <Text className={ui.common.h4}>{t("menus.weekSubtitle")}</Text>
      <View className={ui.menus.headerButtons}>
        <AppButton
          distinctStyle={ui.menus.filterBtn}
          labelStyle={ui.menus.filterBtnLabel}
          label={t("menus.updateDietAllergies")}
          onPress={onOpenFilterModal}
        />
        <AppButton
          distinctStyle={ui.menus.generateBtn}
          labelStyle={ui.menus.filterBtnLabel}
          label={t("menus.regenerate")}
          onPress={onOpenRegenerateModal}
          icon={
            <MaterialCommunityIcons name="chef-hat" size={24} color={colors.iconPrimary} />
          }
        />
      </View>
    </View>
  );
};
