import { ReactNode } from "react";
import { Modal, Text, TouchableOpacity, View } from "react-native";
import { Feather } from "@expo/vector-icons";
import { ui } from "../../../constants/theme/styles";
import { colors } from "../../../constants/theme/colors";

interface TProps {
  isVisible: boolean;
  title: string;
  subtitle?: string;
  onClose?: () => void;
  children: ReactNode;
}

const InfoModal = ({ isVisible, title, subtitle, onClose, children }: TProps) => {
  return (
    <Modal
      visible={isVisible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View className={ui.legal.backdrop}>
        <View className={ui.legal.card}>
          <View className={ui.legal.header}>
            <View className="flex-1 gap-1">
              <Text className={ui.legal.title} accessibilityRole="header">{title}</Text>
              {subtitle && <Text className={ui.legal.docMeta}>{subtitle}</Text>}
            </View>
            {onClose && (
              <TouchableOpacity
                testID="legal-close"
                className={ui.legal.closeBtn}
                onPress={onClose}
              >
                <Feather name="x" size={20} color={colors.textMain} />
              </TouchableOpacity>
            )}
          </View>
          {children}
        </View>
      </View>
    </Modal>
  );
};

export default InfoModal;
