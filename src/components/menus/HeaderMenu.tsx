import { colors } from "../../../constants/theme/colors";
import { Text, TouchableOpacity, View } from "react-native";
import { useTranslation } from "react-i18next";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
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
      <View className={ui.menus.headerText}>
        <Text className={ui.menus.headerTitle} accessibilityRole="header">{t("menus.weekTitle")}</Text>
        <Text className={ui.menus.headerSubtitle}>{t("menus.weekSubtitle")}</Text>
      </View>
      <View className={ui.menus.headerButtons}>
        <TouchableOpacity
          className={ui.menus.headerIconBtnLight}
          onPress={onOpenFilterModal}
          accessibilityLabel={t("menus.updateDietAllergies")}
        >
          <Ionicons name="settings-outline" size={28} color={colors.iconPrimary} />
        </TouchableOpacity>
        <TouchableOpacity
          className={ui.menus.headerIconBtnDark}
          onPress={onOpenRegenerateModal}
          accessibilityLabel={t("menus.regenerate")}
        >
          <MaterialCommunityIcons name="sync" size={28} color={colors.iconOnAccent} />
        </TouchableOpacity>
      </View>
    </View>
  );
};
