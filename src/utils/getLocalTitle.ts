import { type DishResponse } from "../types/menu";

export const getLocalTitle = (dish: DishResponse, language: string): string =>
  language === "fr" ? dish.titleFr : dish.titleEn;

export const getLocalTitleIfExists = (dish: DishResponse | null, language: string) =>
  dish && getLocalTitle(dish, language);
