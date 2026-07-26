import { type DishResponse, type MealSlotResponse } from "../types/menu";
import { getLocalTitle, getLocalTitleIfExists } from "./getLocalTitle";

type BreakfastMeal = { meal: DishResponse; fruit: DishResponse };

const isBreakfast = (
  meal: BreakfastMeal | MealSlotResponse,
): meal is BreakfastMeal => "fruit" in meal;

export const getMealDescription = (
  meal: BreakfastMeal | MealSlotResponse,
  lang: string,
): string => {
  if (isBreakfast(meal)) {
    return [
      getLocalTitle(meal.meal, lang),
      getLocalTitle(meal.fruit, lang),
    ].join(", ");
  }

  return [
    getLocalTitleIfExists(meal.starter, lang),
    getLocalTitle(meal.maindish, lang),
    getLocalTitleIfExists(meal.garniture, lang),
    getLocalTitleIfExists(meal.dessert, lang),
  ]
    .filter(Boolean)
    .join(", ");
};
