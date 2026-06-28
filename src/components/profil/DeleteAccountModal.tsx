import { Text } from "react-native";
import { useTranslation } from "react-i18next";
import { ui } from "../../../constants/theme/styles";
import AppModal from "../shared/AppModal";

interface TModalDelete {
  isVisible: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export const DeleteAccountModal = ({ isVisible, onCancel, onConfirm }: TModalDelete) => {
  const { t } = useTranslation();

  return (
    <AppModal
      isVisible={isVisible}
      title={t("profil.deleteAccount")}
      onCancel={onCancel}
      onConfirm={onConfirm}
    >
      <Text className={ui.common.h4}>{t("profil.confirmDeleteAccount")}</Text>
    </AppModal>
  );
};
