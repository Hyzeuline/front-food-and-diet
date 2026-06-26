import { useContext } from "react";
import { useMutation } from "@tanstack/react-query";
import { router } from "expo-router";
import { api } from "../../../lib/axios";
import { AuthContext } from "../../contexts/AuthContext";
import { DietAllergiesContext } from "../../contexts/DietAllergiesContext";
import { MenuContext, type DayResponse } from "../../contexts/MenuContext";

export const useGenerateMenu = () => {
  const { user } = useContext(AuthContext);
  const { diet, allergies } = useContext(DietAllergiesContext);
  const { setMenu } = useContext(MenuContext);

  return useMutation<DayResponse[]>({
    mutationFn: async () => {
      await api.put(`/users/${user?.id}/diet-allergies`, { diet, allergies });
      const { data } = await api.get<DayResponse[]>("/menus/generate");
      return data;
    },
    onSuccess: (data) => {
      setMenu(data);
      router.navigate("/menu/list");
    },
  });
};
