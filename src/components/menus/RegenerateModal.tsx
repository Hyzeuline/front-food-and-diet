import { Text } from "react-native";
import { useTranslation } from "react-i18next";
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
      onCancel={onCancel}
      onConfirm={handleGenerate}
      isPending={isPending}
    >
      <Text className={ui.common.h4}>{t("menus.regenerateWarning")}</Text>
    </AppModal>
  );
};
