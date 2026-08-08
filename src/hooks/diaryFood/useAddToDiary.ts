import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../../../lib/axios";
import { type DiaryEntry } from "../../types/diary";
import { toLocalDateString } from "../../utils/formatDate";
import { toFilePart } from "../../utils/diary/toFilePart";
import { useSnackBarDiary } from "./useSnackBarDiary";

type AddToDiaryData = {
  date: Date;
  mealType: DiaryEntry["mealType"];
  description: string | null;
  photos: string[];
  fromMenu: boolean;
};

const DIARY_KEY = ["diary-food"] as const;

const buildFormData = ({
  date,
  mealType,
  description,
  photos,
  fromMenu,
}: AddToDiaryData) => {
  const form = new FormData();
  form.append("date", toLocalDateString(date));
  form.append("mealType", mealType);
  form.append("fromMenu", String(fromMenu));
  if (description) form.append("description", description);
  photos
    .filter(uri => !uri.startsWith("http"))
    .forEach((uri, i) => form.append("photos", toFilePart(uri, i)));
  return form;
};

export const useAddToDiary = () => {
  const queryClient = useQueryClient();
  const { showAddSuccess } = useSnackBarDiary();

  return useMutation({
    mutationFn: (data: AddToDiaryData) =>
      api.post("/diary-food", buildFormData(data), {
        headers: { "Content-Type": "multipart/form-data" },
      }),

    onSuccess: () => showAddSuccess(),
    onSettled: () => queryClient.invalidateQueries({ queryKey: DIARY_KEY }),
  });
};
