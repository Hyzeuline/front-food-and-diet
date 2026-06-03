import { Text, View } from "react-native";
import Modal from "react-native-modal";
import { useTranslation } from "react-i18next";
import AppButton from "../shared/AppButton";
import { ui } from "../../../constants/theme/styles";

interface TModalDelete {
  isVisible: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export const DeleteAccountModal = ({
  isVisible,
  onCancel,
  onConfirm,
}: TModalDelete) => {
  const { t } = useTranslation();

  return (
    <Modal isVisible={isVisible} backdropOpacity={0.8}>
      <View className={ui.modal}>
        <Text className={ui.h3}>{t("profil.confirmDeleteAccount")}</Text>
        <View className={ui.containerModalButton}>
          <AppButton
            label={t("profil.cancel")}
            onPress={onCancel}
            distinctStyle={"bg-buttonBgRed/20 flex-1"}
          />
          <AppButton
            label={t("profil.confirm")}
            onPress={onConfirm}
            distinctStyle={"bg-buttonBgGreen flex-1"}
          />
        </View>
      </View>
    </Modal>
  );
};
