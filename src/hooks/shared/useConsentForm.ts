import { useState } from "react";
import { useToggle } from "./useToggle";

export const useConsentForm = (
  onAccept: (consentHealthData: boolean) => void,
) => {
  const [acceptTerms, toggleAcceptTerms] = useToggle(false);
  const [consentHealth, toggleConsentHealth] = useToggle(false);
  const [showError, setShowError] = useState(false);

  const canAccept = acceptTerms && consentHealth;

  const handleAccept = () => {
    if (!canAccept) {
      setShowError(true);
      return;
    }
    onAccept(consentHealth);
  };

  return {
    acceptTerms,
    toggleAcceptTerms,
    consentHealth,
    toggleConsentHealth,
    canAccept,
    showError,
    handleAccept,
  };
};
