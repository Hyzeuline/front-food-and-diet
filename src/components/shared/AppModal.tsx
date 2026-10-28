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
  icon?: ReactNode;
  iconBadgeBg?: string;
  onCancel: () => void;
  onConfirm: () => void;
  isPending?: boolean;
  children?: ReactNode;
  contentStyle?: string;
  scrollable?: boolean;
  variant?: "default" | "danger";
}

const AppModal = ({
  isVisible,
  title,
  icon,
  iconBadgeBg,
  onCancel,
  onConfirm,
  isPending,
  children,
  contentStyle,
  scrollable = false,
  variant = "default",
}: AppModalProps) => {
  const { t } = useTranslation();
  const { height } = useWindowDimensions();

  const isDanger = variant === "danger";
  const cancelStyle = isDanger
    ? ui.common.modalButtonCancelDanger
    : ui.common.modalButtonCancel;
  const confirmStyle = isDanger
    ? ui.common.modalButtonConfirmDanger
    : ui.common.modalButtonConfirm;

  return (
    <Modal
      visible={isVisible}
      transparent
      animationType="slide"
      onRequestClose={onCancel}
    >
      <View className={ui.common.modalBackdrop}>
        <View className={`${ui.common.modal} ${contentStyle ?? "bg-white"}`}>
          <View className={ui.common.modalHandle} />
          {icon && (
            <View
              className={`${ui.common.modalIconBadge} ${iconBadgeBg ?? "bg-iconBoxBg"}`}
            >
              {icon}
            </View>
          )}
          {title && <Text className={ui.common.modalTitle} accessibilityRole="header">{title}</Text>}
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
              className={cancelStyle}
              labelStyle={ui.common.modalButtonLabel}
              noShadow
            />
            <AppButton
              label={t("profil.confirm")}
              onPress={onConfirm}
              disabled={isPending}
              className={confirmStyle}
              labelStyle={ui.common.modalButtonLabelConfirm}
              noShadow
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default AppModal;
