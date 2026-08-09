import { useMutation } from "@tanstack/react-query";
import { api } from "../../../lib/axios";
import { useTranslation } from "react-i18next";
import { jwtDecode } from "jwt-decode";

export interface TLoginData {
  email: string;
  password: string;
}

interface TTokenPayload {
  id: string;
  email: string;
  username: string;
}

export interface TLoginResponse {
  token: string;
  username: string;
  cguVersion: string | null;
}

export const useLogin = () => {
  const { t } = useTranslation();

  return useMutation<TLoginResponse, Error, TLoginData>({
    mutationFn: (data: TLoginData) =>
      api
        .post("/users/login", data)
        .then(res => {
          const { token, cguVersion } = res.data;
          const { username } = jwtDecode<TTokenPayload>(token);
          return { token, username, cguVersion: cguVersion ?? null };
        })
        .catch(err => {
          throw new Error(
            err.response?.data?.message ??
              t("authentification.impossibleToLogin"),
          );
        }),
  });
};
