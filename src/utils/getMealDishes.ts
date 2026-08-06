import { type DishResponse, type MealSlotResponse } from "../types/menu";
import { getLocalTitle, getLocalTitleIfExists } from "./getLocalTitle";

type BreakfastMeal = { meal: DishResponse; fruit: DishResponse };

const isBreakfast = (
  meal: BreakfastMeal | MealSlotResponse,
): meal is BreakfastMeal => "fruit" in meal;

export const getMealDishes = (
  meal: BreakfastMeal | MealSlotResponse,
  lang: string,
): string[] => {
  const parts = isBreakfast(meal)
    ? [getLocalTitle(meal.meal, lang), getLocalTitle(meal.fruit, lang)]
    : [
        getLocalTitleIfExists(meal.starter, lang),
        getLocalTitle(meal.maindish, lang),
        getLocalTitleIfExists(meal.garniture, lang),
        getLocalTitleIfExists(meal.dessert, lang),
      ];
  return parts.filter((part): part is string => Boolean(part));
};
