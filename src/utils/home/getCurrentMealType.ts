export const MAIN_MEALS = ["breakfast", "lunch", "dinner"] as const;
export type MainMealType = (typeof MAIN_MEALS)[number];

export const isMainMealType = (type: string): type is MainMealType =>
  (MAIN_MEALS as readonly string[]).includes(type);

const BREAKFAST_END = 10 * 60 + 30;
const LUNCH_END = 14 * 60 + 30;

export const getCurrentMealType = (date: Date): MainMealType => {
  const minutes = date.getHours() * 60 + date.getMinutes();
  if (minutes < BREAKFAST_END) return "breakfast";
  if (minutes < LUNCH_END) return "lunch";
  return "dinner";
};
