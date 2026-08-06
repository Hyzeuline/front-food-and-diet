import { useContext } from "react";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { AuthContext } from "../../contexts/AuthContext";
import { type MenuDay } from "../../types/menu";
import { toLocalDateString } from "../../utils/formatDate";
import {
  getCurrentMealType,
  type MainMealType,
} from "../../utils/home/getCurrentMealType";
import { getMealDishes } from "../../utils/getMealDishes";

export type NextMeal = {
  mealType: MainMealType;
  dishes: string[];
  imageUrl: string | null;
};

export const useNextMeal = () => {
  const { user } = useContext(AuthContext);
  const { i18n } = useTranslation();

  const { data: menu } = useQuery<MenuDay[]>({
    queryKey: ["menu", user?.id],
    queryFn: () => [],
    enabled: false,
    staleTime: Infinity,
  });

  const now = new Date();
  const todayKey = toLocalDateString(now);
  const today = menu?.find(day => day.date === todayKey) ?? null;

  if (!today) {
    return { nextMeal: null, hasMenu: false };
  }

  const mealType = getCurrentMealType(now);
  const language = i18n.language;

  const nextMeal: NextMeal =
    mealType === "breakfast"
      ? {
          mealType,
          dishes: getMealDishes(today.breakfast, language),
          imageUrl: today.breakfast.meal.imageUrl,
        }
      : {
          mealType,
          dishes: getMealDishes(today[mealType], language),
          imageUrl: today[mealType].maindish.imageUrl,
        };
  return { nextMeal, hasMenu: true };
};
