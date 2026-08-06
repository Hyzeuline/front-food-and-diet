import { Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { ui } from "../../../constants/theme/styles";
import { colors } from "../../../constants/theme/colors";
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
      onCancel={onCancel}
      onConfirm={onConfirm}
      variant="danger"
    >
      <View className="items-center gap-3">
        <View className={ui.profil.deleteIconBox}>
          <Ionicons name="trash-outline" size={24} color={colors.buttonBgDanger} />
        </View>
        <Text className={`${ui.common.h1} text-center`}>
          {t("profil.deleteAccount")}
        </Text>
      </View>
      <Text className={ui.common.modalText}>
        {t("profil.confirmDeleteAccount")}
      </Text>
    </AppModal>
  );
};
