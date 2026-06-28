import { ReactNode } from "react";
import { Modal, Text, View } from "react-native";

import { useTranslation } from "react-i18next";
import AppButton from "./AppButton";
import { ui } from "../../../constants/theme/styles";

interface AppModalProps {
  isVisible: boolean;
  title?: string;
  onCancel: () => void;
  onConfirm: () => void;
  isPending?: boolean;
  children?: ReactNode;
}

const AppModal = ({
  isVisible,
  title,
  onCancel,
  onConfirm,
  isPending,
  children,
}: AppModalProps) => {
  const { t } = useTranslation();

  return (
    <Modal
      visible={isVisible}
      transparent
      animationType="fade"
      onRequestClose={onCancel}
    >
      <View className={ui.common.modalBackdrop}>
        <View className={ui.common.modal}>
          {title && (
            <Text className={`${ui.common.h1} text-center`}>{title}</Text>
          )}
          {children}
          <View className={ui.common.containerModalButton}>
            <AppButton
              label={t("profil.cancel")}
              onPress={onCancel}
              distinctStyle={ui.common.modalButtonCancel}
              labelStyle={ui.common.modalButtonLabel}
            />
            <AppButton
              label={t("profil.confirm")}
              onPress={onConfirm}
              disabled={isPending}
              distinctStyle={ui.common.modalButtonConfirm}
              labelStyle={ui.common.modalButtonLabel}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default AppModal;
