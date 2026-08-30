import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../../../lib/axios";
import { type DiaryEntry } from "../../types/diary";
import { toLocalDateString } from "../../utils/formatDate";
import { toFilePart } from "../../utils/diary/toFilePart";
import { useSnackBarDiary } from "./useSnackBarDiary";

type UpdateMealData = {
  id: number;
  date: Date;
  mealType: DiaryEntry["mealType"];
  description: string | null;
  photos: string[];
};

const buildFormData = ({
  date,
  mealType,
  description,
  photos,
}: Omit<UpdateMealData, "id">) => {
  const form = new FormData();
  form.append("date", toLocalDateString(date));
  form.append("mealType", mealType);
  if (description) form.append("description", description);
  const keptPhotos = photos.filter(uri => uri.startsWith("http"));
  form.append("photos", JSON.stringify(keptPhotos));
  photos
    .filter(uri => !uri.startsWith("http"))
    .forEach((uri, i) => form.append("photos", toFilePart(uri, i)));
  return form;
};

export const useUpdateMeal = () => {
  const queryClient = useQueryClient();
  const { showEditSuccess } = useSnackBarDiary();

  return useMutation({
    mutationFn: ({ id, ...data }: UpdateMealData) =>
      api.patch(`/diary-food/${id}`, buildFormData(data), {
        headers: { "Content-Type": "multipart/form-data" },
      }),
    onSuccess: () => {
      showEditSuccess();
      queryClient.invalidateQueries({ queryKey: ["diary-food"] });
    },
  });
};
