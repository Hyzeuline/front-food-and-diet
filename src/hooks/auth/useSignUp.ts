import { useMutation } from "@tanstack/react-query";
import { api } from "../../../lib/axios";
import { useTranslation } from "react-i18next";

interface SignUpData {
  email: string;
  username: string;
  password: string;
}

interface SignUpResponse {
  message: string;
}

export const useSignUp = () => {
  const { t } = useTranslation();

  return useMutation<SignUpResponse, Error, SignUpData>({
    mutationFn: (data: SignUpData) =>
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
