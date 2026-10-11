import { colors } from "../../../../constants/theme/colors";
import { useTranslation } from "react-i18next";
import { Text, View } from "react-native";
import { ui } from "../../../../constants/theme/styles";
import AppButton from "../../shared/AppButton";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { DietMenu } from "./DietMenu";
import { AllergiesMenu } from "./AllergiesMenu";
import { useGenerateMenu } from "../../../hooks/menus/useGenerateMenu";
import { useUpdateDietAllergies } from "../../../hooks/menus/useUpdateDietAllergies";

export const Filter = () => {
  const { t } = useTranslation();
  const { mutate: generateMenu, isPending } = useGenerateMenu();
  const { mutate: updateDietAllergies, isPending: isUpdating } =
    useUpdateDietAllergies();

  const handleGenerate = () => {
    updateDietAllergies(undefined, { onSuccess: () => generateMenu() });
  };

  return (
    <View className={ui.filter.screenWrapper}>
      <View className={ui.filter.screenHeader}>
        <View className={`${ui.common.modalIconBadge} bg-iconBoxBg`}>
          <MaterialCommunityIcons name="cog-outline" size={30} color={colors.textAccent} />
        </View>
        <Text className={ui.filter.screenTitle} accessibilityRole="header">{t("menus.enterFilters")}</Text>
      </View>
      <View className={ui.common.containerForm}>
        <DietMenu />
        <AllergiesMenu />
      </View>
      <AppButton
        className={ui.filter.generateBtn}
        labelStyle={ui.filter.generateBtnLabel}
        label={t("menus.generate")}
        onPress={handleGenerate}
        disabled={isPending || isUpdating}
        noShadow
        icon={
          <MaterialCommunityIcons name="chef-hat" size={26} color={colors.iconOnAccent} />
        }
      />
    </View>
  );
};
