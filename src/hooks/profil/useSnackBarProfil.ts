import { useTranslation } from "react-i18next";
import { useSnackBar } from "../shared/useSnackBar";

export const useSnackBarProfil = () => {
  const { t } = useTranslation();
  const { showSuccess, showError } = useSnackBar();

  return {
    showSuccess: () => showSuccess(t("profil.successUpdateProfil")),
    showUpdateError: (message?: string) => showError(message ?? t("profil.impossibleToUpdateProfil")),
    showDeleteError: (message?: string) => showError(message ?? t("profil.impossibleToDeleteAccount")),
  };
};
