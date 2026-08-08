import { type DiaryEntry } from "../../types/diary";

type MealFormData = {
  date: Date;
  mealType: DiaryEntry["mealType"];
  description: string;
  photos: string[];
};

export type MealPayload = {
  date: Date;
  mealType: DiaryEntry["mealType"];
  description: string | null;
  photos: string[];
  fromMenu: boolean;
};

export const buildMealPayload = ({
  date,
  mealType,
  description,
  photos,
}: MealFormData): MealPayload => ({
  date,
  mealType,
  description: description.trim() || null,
  photos,
  fromMenu: false,
});
