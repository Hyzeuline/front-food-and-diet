import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../../../lib/axios";
import { useSnackBarDiary } from "./useSnackBarDiary";

export const useAnalyzeMeal = () => {
  const queryClient = useQueryClient();
  const { showAnalyzeError } = useSnackBarDiary();

  return useMutation({
    mutationFn: async (id: number) => {
      await api.post(`/meal-analysis/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["diary-food"] });
    },
    onError: () => showAnalyzeError(),
  });
};
