import { View } from "react-native";
import { useTranslation } from "react-i18next";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../../../constants/theme/colors";
import { ui } from "../../../constants/theme/styles";
import { DietMenu } from "./filter/DietMenu";
import { AllergiesMenu } from "./filter/AllergiesMenu";
import { useUpdateDietAllergies } from "../../hooks/menus/useUpdateDietAllergies";
import { useGenerateMenu } from "../../hooks/menus/useGenerateMenu";
import AppModal from "../shared/AppModal";

interface FilterModalProps {
  isVisible: boolean;
  onCancel: () => void;
}

export const FilterModal = ({ isVisible, onCancel }: FilterModalProps) => {
  const { t } = useTranslation();
  const { mutate: updateDietAllergies, isPending: isUpdating } = useUpdateDietAllergies();
  const { mutate: generateMenu, isPending: isGenerating } = useGenerateMenu();

  const handleConfirm = () => {
    onCancel();
    updateDietAllergies(undefined, { onSuccess: () => generateMenu() });
  };

  return (
    <AppModal
      isVisible={isVisible}
      title={t("menus.updateDietAllergies")}
      icon={<Ionicons name="settings-outline" size={30} color={colors.textAccent} />}
      onCancel={onCancel}
      onConfirm={handleConfirm}
      isPending={isUpdating || isGenerating}
    >
      <View className={ui.common.containerForm}>
        <DietMenu />
        <AllergiesMenu />
      </View>
    </AppModal>
  );
};
