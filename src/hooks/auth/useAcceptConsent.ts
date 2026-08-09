import { useMutation } from "@tanstack/react-query";
import { api } from "../../../lib/axios";
import { useTranslation } from "react-i18next";

export interface TAcceptConsentPayload {
  userId: string;
  cguVersion: string;
  consentHealthData: boolean;
}

export const useAcceptConsent = () => {
  const { t } = useTranslation();

  return useMutation<void, Error, TAcceptConsentPayload>({
    mutationFn: ({ userId, cguVersion, consentHealthData }) =>
      api
        .post(`/users/${userId}/consents`, {
          cguVersion,
          consentHealthData,
        })
        .then(() => undefined)
        .catch(err => {
          throw new Error(
            err.response?.data?.message ??
              t("authentification.impossibleToLogin"),
          );
        }),
  });
};
