import { View } from "react-native";
import { useTranslation } from "react-i18next";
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
  const { mutateAsync: updateDietAllergiesAsync, isPending: isUpdating } = useUpdateDietAllergies();
  const { mutate: generateMenu, isPending: isGenerating } = useGenerateMenu();

  const handleConfirm = async () => {
    onCancel();
    try {
      await updateDietAllergiesAsync();
      generateMenu();
    } catch {
      // onError in useUpdateDietAllergies handles the error toast
    }
  };

  return (
    <AppModal
      isVisible={isVisible}
      title={t("menus.updateDietAllergies")}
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
