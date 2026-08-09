import { useMutation } from "@tanstack/react-query";
import { api } from "../../../lib/axios";
import { useTranslation } from "react-i18next";
import { jwtDecode } from "jwt-decode";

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

interface TTokenPayload {
  id: string;
  email: string;
  username: string;
}

interface TSignUpResponse {
  token: string;
  username: string;
}

export const useSignUp = () => {
  const { t } = useTranslation();

  return useMutation<TSignUpResponse, Error, TSignUpPayload>({
    mutationFn: (data: TSignUpPayload) =>
      api
        .post("/users/signup", data)
        .then(res => {
          const { token } = res.data;
          const { username } = jwtDecode<TTokenPayload>(token);
          return { token, username };
        })
        .catch(err => {
          throw new Error(
            err.response?.data?.message ??
              t("authentification.impossibleToSignup"),
          );
        }),
  });
};
