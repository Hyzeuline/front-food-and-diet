import { useTranslation } from "react-i18next";
import { showToast } from "../../components/shared/SnackBar";
import { colors } from "../../../constants/theme/colors";

export const useSnackBarProfil = () => {
  const { t } = useTranslation();

  const showSuccess = () => {
    showToast({
      type: "success",
      message: t("profil.successUpdateProfil"),
      bg: colors.labelBgSuccess,
      textColor: colors.textSuccess,
    });
  };

  const showUpdateError = (message?: string) => {
    showToast({
      type: "error",
      message: message ?? t("profil.impossibleToUpdateProfil"),
      bg: colors.labelBgError,
      textColor: colors.textError,
    });
  };

  const showDeleteError = (message?: string) => {
    showToast({
      type: "error",
      message: message ?? t("profil.impossibleToDeleteAccount"),
      bg: colors.labelBgError,
      textColor: colors.textError,
    });
  };

  return { showSuccess, showUpdateError, showDeleteError };
};
