import { useMutation, useQueryClient } from "@tanstack/react-query";
import { router } from "expo-router";
import { useContext } from "react";
import { api } from "../../../lib/axios";
import { type DayResponse } from "../../types/menu";
import { useSnackBarMenus } from "./useSnackBarMenus";
import { AuthContext } from "../../contexts/AuthContext";

export const useGenerateMenu = () => {
  const queryClient = useQueryClient();
  const { user } = useContext(AuthContext);
  const { showGenerateError } = useSnackBarMenus();

  return useMutation<DayResponse[]>({
    mutationFn: async () => {
      const { data } = await api.get<DayResponse[]>("/menus/generate");
      return data;
    },
    onSuccess: async data => {
      queryClient.setQueryData(["menu", user?.id], data);
      queryClient.setQueryData(["menu-generated-at", user?.id], new Date());
      router.navigate("/menu/list");
    },
    onError: () => showGenerateError(),
  });
};
