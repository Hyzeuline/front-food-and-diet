import { useMutation } from "@tanstack/react-query";
import { api } from "../../../lib/axios";
import { useTranslation } from "react-i18next";

export interface TForgotData {
  email: string;
}

interface TForgotResponse {
  message: string;
}

export const useForgotPassword = () => {
  const { t } = useTranslation();

  return useMutation<TForgotResponse, Error, TForgotData>({
    mutationFn: (data: TForgotData) =>
      api
        .post("/users/forgot-password", data)
        .then(res => res.data)
        .catch(err => {
          throw new Error(
            err.response?.data?.message ?? t("authentification.emailNotsend"),
          );
        }),
  });
};
