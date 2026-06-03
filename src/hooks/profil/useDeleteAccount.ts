import { useMutation } from "@tanstack/react-query";
import { api } from "../../../lib/axios";
import { useTranslation } from "react-i18next";

export interface TDeleteData {
  id: string;
}

interface DeleteResponse {
  message: string;
}

export const useDelete = () => {
  const { t } = useTranslation();

  return useMutation<DeleteResponse, Error, TDeleteData>({
    mutationFn: ({ id }: TDeleteData) =>
      api
        .delete(`/users/${id}`)
        .then(res => res.data)
        .catch(err => {
          throw new Error(
            err.response?.data?.message ??
              t("profil.impossibleToDeleteAccount"),
          );
        }),
  });
};
