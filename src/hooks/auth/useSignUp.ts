import { useMutation } from "@tanstack/react-query";
import { api } from "../../../lib/axios";
import { useTranslation } from "react-i18next";

export interface TSignUpFormData {
  email: string;
  username: string;
  password: string;
  confirmpassword: string;
  acceptTerms: boolean;
  consentHealthData: boolean;
}

interface TSignUpPayload {
  email: string;
  username: string;
  password: string;
  cguVersion: string;
  consentHealthData: boolean;
}

interface TSignUpResponse {
  message: string;
}

export const useSignUp = () => {
  const { t } = useTranslation();

  return useMutation<TSignUpResponse, Error, TSignUpPayload>({
    mutationFn: (data: TSignUpPayload) =>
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
