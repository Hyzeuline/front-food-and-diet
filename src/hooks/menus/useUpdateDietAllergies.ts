import { useContext } from "react";
import { useMutation } from "@tanstack/react-query";
import { api } from "../../../lib/axios";
import { AuthContext } from "../../contexts/AuthContext";
import { DietAllergiesContext } from "../../contexts/DietAllergiesContext";
import { useSnackBarMenus } from "./useSnackBarMenus";

export const useUpdateDietAllergies = () => {
  const { user } = useContext(AuthContext);
  const { diet, allergies } = useContext(DietAllergiesContext);
  const { showUpdateSuccess, showUpdateError } = useSnackBarMenus();

  return useMutation({
    mutationFn: async () => {
      await api.put(`/users/${user?.id}/diet-allergies`, { diet, allergies });
    },
    onSuccess: () => showUpdateSuccess(),
    onError: () => showUpdateError(),
  });
};
