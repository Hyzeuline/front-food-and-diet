import { useMutation } from "@tanstack/react-query";
import { api } from "../../../lib/axios";
import { useTranslation } from "react-i18next";

export interface TLoginData {
  email: string;
  password: string;
}

interface TLoginResponse {
  message: string;
}

export const useLogin = () => {
  const { t } = useTranslation();

  return useMutation<TLoginResponse, Error, TLoginData>({
    mutationFn: (data: TLoginData) =>
      api
        .post("/users/login", data)
        .then(res => res.data)
        .catch(err => {
          throw new Error(
            err.response?.data?.message ??
              t("authentification.impossibleToLogin"),
          );
        }),
  });
};
