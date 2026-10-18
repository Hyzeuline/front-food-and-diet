import { useState } from "react";
import { useTranslation } from "react-i18next";
import { type DiaryEntry } from "../../types/diary";
import { buildMealPayload } from "../../utils/diary/buildMealPayload";
import { patchState } from "../../utils/patchState";
import { useVisibleModal } from "../shared/useVisibleModal";
import { useAddToDiary } from "./useAddToDiary";
import { useUpdateMeal } from "./useUpdateMeal";

export const MAX_MEAL_PHOTOS = 3;

type FormMealData = {
  date: Date;
  mealType: DiaryEntry["mealType"] | null;
  description: string;
  photos: string[];
};

const createInitialData = (date: Date = new Date()): FormMealData => ({
  date,
  mealType: "lunch",
  description: "",
  photos: [],
});

export const useFormMealModal = () => {
  const { t } = useTranslation();
  const { isVisible, open: openModal, close } = useVisibleModal();
  const { mutate: addMeal, isPending: isAdding } = useAddToDiary();
  const { mutate: updateMeal, isPending: isUpdating } = useUpdateMeal();
  const [data, setData] = useState<FormMealData>(createInitialData);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const isEditing = editingId !== null;

  const open = (initialDate?: Date) => {
    setEditingId(null);
    setErrorMessage(null);
    setData(createInitialData(initialDate ?? new Date()));
    openModal();
  };

  const openForEdit = (entry: DiaryEntry) => {
    setEditingId(entry.id);
    setErrorMessage(null);
    setData({
      date: new Date(entry.date),
      mealType: entry.mealType,
      description: entry.description ?? "",
      photos: entry.photos ?? [],
    });
    openModal();
  };

  const setDate = (date: Date) => setData(patchState({ date }));

  const setMealType = (mealType: string) =>
    setData(patchState({ mealType: mealType as DiaryEntry["mealType"] }));

  const setDescription = (description: string) =>
    setData(patchState({ description }));

  const addPhotos = (newPhotos: string[]) =>
    setData(prev => {
      const remaining = MAX_MEAL_PHOTOS - prev.photos.length;
      if (remaining <= 0) return prev;
      return { ...prev, photos: [...prev.photos, ...newPhotos.slice(0, remaining)] };
    });

  const removePhoto = (photo: string) =>
    setData(prev => ({
      ...prev,
      photos: prev.photos.filter(p => p !== photo),
    }));

  const confirm = () => {
    if (!data.mealType) return;
    setErrorMessage(null);
    const payload = buildMealPayload({ ...data, mealType: data.mealType });

    const handlers = {
      onSuccess: () => close(),
      onError: (error: unknown) => {
        const message = (
          error as { response?: { data?: { message?: string } } }
        ).response?.data?.message;
        setErrorMessage(
          message ?? t(isEditing ? "diary.editError" : "diary.addError"),
        );
      },
    };

    if (editingId !== null) {
      updateMeal({ id: editingId, ...payload }, handlers);
    } else {
      addMeal(payload, handlers);
    }
  };

  return {
    isVisible,
    open,
    openForEdit,
    close,
    isEditing,
    date: data.date,
    setDate,
    mealType: data.mealType,
    setMealType,
    description: data.description,
    setDescription,
    photos: data.photos,
    addPhotos,
    removePhoto,
    isPending: isAdding || isUpdating,
    errorMessage,
    confirm,
  };
};
