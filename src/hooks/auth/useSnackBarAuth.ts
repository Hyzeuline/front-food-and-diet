import { useTranslation } from "react-i18next";
import { useSnackBar } from "../shared/useSnackBar";

export const useSnackBarAuth = () => {
  const { t } = useTranslation();
  const { showSuccess, showError } = useSnackBar();

  return {
    showEmailSuccess: () => showSuccess(t("authentification.emailSend")),
    showResetSuccess: () => showSuccess(t("authentification.successResetPassword")),
    showEmailError: (message?: string) => showError(message ?? t("authentification.emailNotSend")),
    showResetError: (message?: string) => showError(message ?? t("authentification.errorResetPassword")),
  };
};
