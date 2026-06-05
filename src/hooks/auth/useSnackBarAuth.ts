import { useTranslation } from "react-i18next";
import { showToast } from "../../components/shared/SnackBar";
import { colors } from "../../../constants/theme/colors";

export const useSnackBarAuth = () => {
  const { t } = useTranslation();

  const showEmailSuccess = () => {
    showToast({
      type: "success",
      message: t("authentification.emailSend"),
      bg: colors.labelBgSuccess,
      textColor: colors.textSuccess,
    });
  };

  const showResetSuccess = () => {
    showToast({
      type: "success",
      message: t("authentification.successResetPassword"),
      bg: colors.labelBgSuccess,
      textColor: colors.textSuccess,
    });
  };

  const showEmailError = (message?: string) => {
    showToast({
      type: "error",
      message: message ?? t("authentification.emailNotSend"),
      bg: colors.labelBgError,
      textColor: colors.textError,
    });
  };

  const showResetError = (message?: string) => {
    showToast({
      type: "error",
      message: message ?? t("authentification.errorResetPassword"),
      bg: colors.labelBgError,
      textColor: colors.textError,
    });
  };

  return { showEmailSuccess, showResetSuccess, showEmailError, showResetError };
};
