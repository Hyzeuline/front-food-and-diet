import { Text } from "react-native";
import { useTranslation } from "react-i18next";
import { ui } from "../../../constants/theme/styles";
import AppModal from "../shared/AppModal";

interface DeleteMealModalProps {
  isVisible: boolean;
  onCancel: () => void;
  onConfirm: () => void;
  isPending?: boolean;
}

const DeleteMealModal = ({
  isVisible,
  onCancel,
  onConfirm,
  isPending,
}: DeleteMealModalProps) => {
  const { t } = useTranslation();

  return (
    <AppModal
      isVisible={isVisible}
      title={t("diary.deleteMealTitle")}
      onCancel={onCancel}
      onConfirm={onConfirm}
      isPending={isPending}
    >
      <Text className={ui.common.h4}>{t("diary.deleteMealConfirm")}</Text>
    </AppModal>
  );
};

export default DeleteMealModal;
