import { useTranslation } from "react-i18next";
import { useSnackBar } from "../shared/useSnackBar";

export const useSnackBarDiary = () => {
  const { t } = useTranslation();
  const { showSuccess, showError } = useSnackBar();

  return {
    showAddSuccess: () => showSuccess(t("diary.addSuccess")),
    showAddError: () => showError(t("diary.addError")),
    showEditSuccess: () => showSuccess(t("diary.editSuccess")),
    showEditError: () => showError(t("diary.editError")),
    showDeleteSuccess: () => showSuccess(t("diary.deleteSuccess")),
    showDeleteError: () => showError(t("diary.deleteError")),
    showAnalyzeError: () => showError(t("diary.analyzeError")),
  };
};
