import { useContext } from "react";
import { router } from "expo-router";
import { AuthContext } from "../../contexts/AuthContext";
import { useVisibleModal } from "../shared/useVisibleModal";
import { useAcceptConsent } from "./useAcceptConsent";
import { CURRENT_CGU_VERSION } from "../../../constants/legal";

export const useReconsent = () => {
  const { user, logout } = useContext(AuthContext);
  const { isVisible, open, close } = useVisibleModal();
  const acceptConsent = useAcceptConsent();

  const onRefuse = async () => {
    close();
    await logout();
  };

  const onAccept = (consentHealthData: boolean) => {
    if (!user?.id) {
      onRefuse();
      return;
    }
    acceptConsent.mutate(
      {
        userId: user.id,
        cguVersion: CURRENT_CGU_VERSION,
        consentHealthData,
      },
      {
        onSuccess: () => {
          close();
          router.navigate("/home");
        },
      },
    );
  };

  return {
    isVisible,
    open,
    onAccept,
    onRefuse,
    isPending: acceptConsent.isPending,
    errorMessage: acceptConsent.error?.message,
  };
};
