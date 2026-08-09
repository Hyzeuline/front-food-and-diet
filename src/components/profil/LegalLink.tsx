import { Text, TouchableOpacity } from "react-native";
import { useTranslation } from "react-i18next";
import { Ionicons } from "@expo/vector-icons";

import { colors } from "../../../constants/theme/colors";
import { ui } from "../../../constants/theme/styles";
import LegalModal from "../legal/LegalModal";
import { useVisibleModal } from "../../hooks/shared/useVisibleModal";

export const LegalLink = () => {
  const { t } = useTranslation();
  const legalModal = useVisibleModal();

  return (
    <>
      <TouchableOpacity className={ui.profil.linkRow} onPress={legalModal.open}>
        <Ionicons
          name="document-text-outline"
          size={20}
          color={colors.textAccent}
        />
        <Text className={ui.profil.legalLinkLabel}>
          {t("profil.legalLink")}
        </Text>
      </TouchableOpacity>
      <LegalModal isVisible={legalModal.isVisible} onClose={legalModal.close} />
    </>
  );
};
