import { useMutation, useQueryClient } from "@tanstack/react-query";
import { router } from "expo-router";
import { useContext } from "react";
import { Image } from "expo-image";
import { api } from "../../../lib/axios";
import { type DayResponse } from "../../types/menu";
import { assignMenuDates } from "../../utils/menus/assignMenuDates";
import { buildOptimizedImageUrl } from "../../utils/menus/buildOptimizedImageUrl";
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
      const firstMealDate = new Date();
      const menu = assignMenuDates(data, firstMealDate);
      queryClient.setQueryData(["menu", user?.id], menu);
      queryClient.setQueryData(["menu-generated-at", user?.id], firstMealDate);
      data.flatMap((day) => [
        day.breakfast?.meal?.imageUrl,
        day.lunch?.maindish?.imageUrl,
        day.dinner?.maindish?.imageUrl,
      ]).forEach((url) => {
        const optimized = buildOptimizedImageUrl(url ?? null);
        if (optimized) Image.prefetch(optimized);
      });
      router.navigate("/menu/list");
    },
    onError: () => showGenerateError(),
  });
};
