import { ReactNode } from "react";
import {
  Modal,
  ScrollView,
  Text,
  useWindowDimensions,
  View,
} from "react-native";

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
  contentStyle?: string;
  scrollable?: boolean;
}

const AppModal = ({
  isVisible,
  title,
  onCancel,
  onConfirm,
  isPending,
  children,
  contentStyle,
  scrollable = false,
}: AppModalProps) => {
  const { t } = useTranslation();
  const { height } = useWindowDimensions();

  return (
    <Modal
      visible={isVisible}
      transparent
      animationType="fade"
      onRequestClose={onCancel}
    >
      <View className={ui.common.modalBackdrop}>
        <View className={`${ui.common.modal} ${contentStyle ?? "bg-white"}`}>
          {title && (
            <Text className={`${ui.common.h1} text-center`}>{title}</Text>
          )}
          {children &&
            (scrollable ? (
              <ScrollView
                style={{ maxHeight: height * 0.6 }}
                contentContainerStyle={{ gap: 24 }}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
              >
                {children}
              </ScrollView>
            ) : (
              children
            ))}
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
