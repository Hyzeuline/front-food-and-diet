import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../../../lib/axios";
import { useSnackBarDiary } from "./useSnackBarDiary";

export const useDeleteMeal = () => {
  const queryClient = useQueryClient();
  const { showDeleteSuccess, showDeleteError } = useSnackBarDiary();

  return useMutation({
    mutationFn: async (id: number) => {
      await api.delete(`/diary-food/${id}`);
    },
    onError: () => showDeleteError(),
    onSuccess: () => showDeleteSuccess(),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["diary-food"] });
    },
  });
};
