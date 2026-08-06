import { type DayResponse, type MenuDay } from "../../types/menu";
import { toLocalDateString } from "../formatDate";

export const assignMenuDates = (days: DayResponse[], from: Date): MenuDay[] =>
  days.map((day, index) => {
    const date = new Date(from);
    date.setDate(from.getDate() + index);
    return { ...day, date: toLocalDateString(date) };
  });
