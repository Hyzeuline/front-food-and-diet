import { createContext } from "react";

export type DishResponse = {
  id: number;
  titleFr: string;
  titleEn: string;
  imageUrl: string | null;
  recipeId: number | null;
};

type MealSlotResponse = {
  maindish: DishResponse;
  garniture: DishResponse | null;
  starter: DishResponse | null;
  dessert: DishResponse | null;
};

type BreakfastResponse = {
  meal: DishResponse;
  fruit: DishResponse;
};

export type DayResponse = {
  day: number;
  breakfast: BreakfastResponse;
  lunch: MealSlotResponse;
  dinner: MealSlotResponse;
};

export type TMenuContext = {
  menu: DayResponse[] | null;
  setMenu: (menu: DayResponse[]) => void;
};

export const MenuContext = createContext<TMenuContext>({
  menu: null,
  setMenu: () => {},
});
