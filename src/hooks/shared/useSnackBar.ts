import { showToast } from "../../components/shared/SnackBar";
import { colors } from "../../../constants/theme/colors";

export const useSnackBar = () => {
  const showSuccess = (message: string) => {
    showToast({
      type: "success",
      message,
      bg: colors.labelBgSuccess,
      textColor: colors.textSuccess,
    });
  };

  const showError = (message: string) => {
    showToast({
      type: "error",
      message,
      bg: colors.labelBgError,
      textColor: colors.textError,
    });
  };

  return { showSuccess, showError };
};
