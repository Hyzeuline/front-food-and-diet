export type DishResponse = {
  id: number;
  titleFr: string;
  titleEn: string;
  imageUrl: string | null;
  recipeId: number | null;
};

export type MealSlotResponse = {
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

export type MenuDay = DayResponse & {
  date: string;
};
