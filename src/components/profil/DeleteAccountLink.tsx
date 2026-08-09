import { Text, TouchableOpacity } from "react-native";
import { useTranslation } from "react-i18next";
import { Ionicons } from "@expo/vector-icons";

import { colors } from "../../../constants/theme/colors";
import { ui } from "../../../constants/theme/styles";
import { DeleteAccountModal } from "./DeleteAccountModal";

interface TProps {
  isModalVisible: boolean;
  onOpen: () => void;
  onCancel: () => void;
  onConfirm: () => void;
}

export const DeleteAccountLink = ({
  isModalVisible,
  onOpen,
  onCancel,
  onConfirm,
}: TProps) => {
  const { t } = useTranslation();

  return (
    <>
      <TouchableOpacity className={ui.profil.linkRow} onPress={onOpen}>
        <Ionicons name="trash-outline" size={20} color={colors.textError} />
        <Text className={ui.profil.deleteLinkLabel}>
          {t("profil.deleteAccount")}
        </Text>
      </TouchableOpacity>

      <DeleteAccountModal
        isVisible={isModalVisible}
        onCancel={onCancel}
        onConfirm={onConfirm}
      />
    </>
  );
};
