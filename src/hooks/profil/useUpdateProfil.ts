import { useMutation } from "@tanstack/react-query";
import { api } from "../../../lib/axios";
import { useTranslation } from "react-i18next";

export interface TUpdateData {
  id: string;
  email?: string;
  username?: string;
}

interface UpdateResponse {
  message: string;
}

export const useUpdate = () => {
  const { t } = useTranslation();

  return useMutation<UpdateResponse, Error, TUpdateData>({
    mutationFn: ({ id, ...body }: TUpdateData) =>
      api
        .put(`/users/${id}`, body)
        .then(res => res.data)
        .catch(err => {
          throw new Error(
            err.response?.data?.message ?? t("profil.impossibleToUpdateProfil"),
          );
        }),
  });
};
