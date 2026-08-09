import {
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";
import { useTranslation } from "react-i18next";
import { ui } from "../../../constants/theme/styles";
import { useConsentForm } from "../../hooks/shared/useConsentForm";
import InfoModal from "../shared/InfoModal";
import Checkbox from "../shared/Checkbox";
import LegalTabs from "./LegalTabs";
import AppButton from "../shared/AppButton";

interface TProps {
  isVisible: boolean;
  isPending?: boolean;
  errorMessage?: string;
  onAccept: (consentHealthData: boolean) => void;
  onRefuse: () => void;
}

const ReconsentModal = ({
  isVisible,
  isPending,
  errorMessage,
  onAccept,
  onRefuse,
}: TProps) => {
  const { t } = useTranslation();
  const { height } = useWindowDimensions();
  const {
    acceptTerms,
    toggleAcceptTerms,
    consentHealth,
    toggleConsentHealth,
    canAccept,
    showError,
    handleAccept,
  } = useConsentForm(onAccept);

  return (
    <InfoModal
      isVisible={isVisible}
      title={t("legal.reconsent.title")}
      subtitle={t("legal.reconsent.subtitle")}
    >
      <LegalTabs scrollMaxHeight={height * 0.4} />

      <View className={ui.legal.footer}>
        <Checkbox
          testID="reconsent-terms"
          value={acceptTerms}
          onValueChange={toggleAcceptTerms}
        >
          {t("legal.consent.terms")}
        </Checkbox>

        <Checkbox
          testID="reconsent-health"
          value={consentHealth}
          onValueChange={toggleConsentHealth}
        >
          {t("legal.consent.health")}
        </Checkbox>

        {showError && !canAccept && (
          <Text className={ui.legal.consentError}>
            {t("legal.reconsent.consentRequired")}
          </Text>
        )}

        {errorMessage && (
          <Text className={ui.legal.consentError}>{errorMessage}</Text>
        )}

        <AppButton
          label={t("legal.reconsent.accept")}
          onPress={handleAccept}
          disabled={isPending}
          className={ui.legal.acceptBtn}
          labelStyle={ui.legal.acceptBtnLabel}
          noShadow
        />
        <TouchableOpacity
          className={ui.legal.refuseBtn}
          onPress={onRefuse}
          disabled={isPending}
        >
          <Text className={ui.legal.refuseLabel}>
            {t("legal.reconsent.refuse")}
          </Text>
        </TouchableOpacity>
      </View>
    </InfoModal>
  );
};

export default ReconsentModal;
