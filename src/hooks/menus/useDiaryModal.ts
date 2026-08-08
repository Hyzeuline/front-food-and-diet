import { useState } from "react";
import { type DayResponse } from "../../types/menu";
import { type DiaryEntry } from "../../types/diary";
import { getMealDishes } from "../../utils/getMealDishes";
import { useVisibleModal } from "../shared/useVisibleModal";
import { useAddToDiary } from "../diaryFood/useAddToDiary";
import { useSnackBarDiary } from "../diaryFood/useSnackBarDiary";

type DiaryData = {
  date: Date;
  mealType: DiaryEntry["mealType"] | null;
  description: string | null;
  photo?: string;
};

const initialData: DiaryData = {
  date: new Date(),
  mealType: null,
  description: null,
  photo: undefined,
};

export const useDiaryModal = (lang: string) => {
  const { isVisible, open: openModal, close } = useVisibleModal();
  const { mutate, isPending } = useAddToDiary();
  const { showAddError } = useSnackBarDiary();
  const [data, setData] = useState<DiaryData>(initialData);

  const open = (selectedMealType: string, selectedDay: DayResponse) => {
    const meal =
      selectedMealType === "breakfast"
        ? selectedDay.breakfast
        : selectedMealType === "lunch"
          ? selectedDay.lunch
          : selectedDay.dinner;

    setData({
      date: new Date(),
      mealType: selectedMealType as DiaryEntry["mealType"],
      description: getMealDishes(meal, lang).join(", ") || null,
      photo:
        selectedMealType === "breakfast"
          ? (selectedDay.breakfast.meal.imageUrl ?? undefined)
          : selectedMealType === "lunch"
            ? (selectedDay.lunch.maindish.imageUrl ?? undefined)
            : (selectedDay.dinner.maindish.imageUrl ?? undefined),
    });
    openModal();
  };

  const confirm = () => {
    if (!data.mealType) return;
    mutate(
      {
        date: data.date,
        mealType: data.mealType,
        description: data.description,
        photos: data.photo ? [data.photo] : [],
        fromMenu: true,
      },
      {
        onSuccess: close,
        onError: () => {
          close();
          showAddError();
        },
      },
    );
  };

  return {
    isVisible,
    open,
    close,
    date: data.date,
    setDate: (date: Date) => setData(prev => ({ ...prev, date })),
    mealType: data.mealType,
    setMealType: (mealType: string) =>
      setData(prev => ({
        ...prev,
        mealType: mealType as DiaryEntry["mealType"],
      })),
    isPending,
    confirm,
  };
};
