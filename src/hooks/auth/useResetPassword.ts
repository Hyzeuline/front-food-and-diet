import { useMutation } from "@tanstack/react-query";
import { api } from "../../../lib/axios";
import { useTranslation } from "react-i18next";

export interface TResetData {
  token: string;
  newPassword: string;
}

interface TResetResponse {
  message: string;
}

export const useResetPassword = () => {
  const { t } = useTranslation();

  return useMutation<TResetResponse, Error, TResetData>({
    mutationFn: (data: TResetData) =>
      api
        .post("/users/reset-password", data)
        .then(res => res.data)
        .catch(err => {
          throw new Error(
            err.response?.data?.message ??
              t("authentification.errorResetPassword"),
          );
        }),
  });
};
