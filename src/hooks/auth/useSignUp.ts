import { useMutation } from "@tanstack/react-query";
import { api } from "../../../lib/axios";
import { useTranslation } from "react-i18next";

export interface TSignUpData {
  email: string;
  username: string;
  password: string;
  confirmpassword?: string;
}

interface TSignUpResponse {
  message: string;
}

export const useSignUp = () => {
  const { t } = useTranslation();

  return useMutation<TSignUpResponse, Error, TSignUpData>({
    mutationFn: (data: TSignUpData) =>
      api
        .post("/users/signup", data)
        .then(res => res.data)
        .catch(err => {
          throw new Error(
            err.response?.data?.message ??
              t("authentification.impossibleToSignup"),
          );
        }),
  });
};
