import { useTranslation } from "react-i18next";
import { useSnackBar } from "../shared/useSnackBar";

export const useSnackBarMenus = () => {
  const { t } = useTranslation();
  const { showError, showSuccess } = useSnackBar();

  return {
    showGenerateError: () => showError(t("menus.generateError")),
    showUpdateSuccess: () => showSuccess(t("menus.updateSuccess")),
    showUpdateError: () => showError(t("menus.updateError")),
  };
};
