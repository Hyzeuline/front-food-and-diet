import { Text } from "react-native";
import { useTranslation } from "react-i18next";
import { Feather } from "@expo/vector-icons";
import { ui } from "../../../constants/theme/styles";
import { colors } from "../../../constants/theme/colors";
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
      icon={<Feather name="trash-2" size={24} color={colors.buttonBgDanger} />}
      iconBadgeBg="bg-iconBoxDanger"
      onCancel={onCancel}
      onConfirm={onConfirm}
      isPending={isPending}
      variant="danger"
    >
      <Text className={ui.common.h4}>{t("diary.deleteMealConfirm")}</Text>
    </AppModal>
  );
};

export default DeleteMealModal;
