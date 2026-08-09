import { useWindowDimensions } from "react-native";
import { useTranslation } from "react-i18next";
import InfoModal from "../shared/InfoModal";
import LegalTabs from "./LegalTabs";

interface TProps {
  isVisible: boolean;
  onClose: () => void;
}

const LegalModal = ({ isVisible, onClose }: TProps) => {
  const { t } = useTranslation();
  const { height } = useWindowDimensions();

  return (
    <InfoModal isVisible={isVisible} title={t("legal.title")} onClose={onClose}>
      <LegalTabs scrollMaxHeight={height * 0.6} />
    </InfoModal>
  );
};

export default LegalModal;
