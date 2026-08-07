import { Text } from "react-native";
import { useTranslation } from "react-i18next";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { colors } from "../../../constants/theme/colors";
import { ui } from "../../../constants/theme/styles";
import { useGenerateMenu } from "../../hooks/menus/useGenerateMenu";
import AppModal from "../shared/AppModal";

interface RegenerateModalProps {
  isVisible: boolean;
  onCancel: () => void;
}

export const RegenerateModal = ({ isVisible, onCancel }: RegenerateModalProps) => {
  const { t } = useTranslation();
  const { mutate: generateMenu, isPending } = useGenerateMenu();

  const handleGenerate = () => {
    generateMenu(undefined, { onSettled: onCancel });
  };

  return (
    <AppModal
      isVisible={isVisible}
      title={t("menus.regenerateTitle")}
      icon={<MaterialCommunityIcons name="sync" size={30} color={colors.textAccent} />}
      onCancel={onCancel}
      onConfirm={handleGenerate}
      isPending={isPending}
    >
      <Text className={ui.common.modalText}>{t("menus.regenerateWarning")}</Text>
    </AppModal>
  );
};
