import { useCallback, useMemo, useState } from "react";
import { useHorizontalSwipe } from "../shared/useHorizontalSwipe";

const getMonday = (date: Date): Date => {
  const d = new Date(date);
  const day = d.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diff);
  d.setHours(0, 0, 0, 0);
  return d;
};

const isSameDay = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();

export type DiaryDay = {
  id: number;
  day: string;
  number: number;
  month: string;
  date: Date;
};

const getWeekDays = (from: Date, locale: string): DiaryDay[] =>
  Array.from({ length: 7 }, (_, i) => {
    const date = new Date(from);
    date.setDate(from.getDate() + i);
    return {
      id: i,
      day: date.toLocaleDateString(locale, { weekday: "short" }),
      number: date.getDate(),
      month: date.toLocaleDateString(locale, { month: "short" }),
      date,
    };
  });

export const useDiaryDateNavigation = (lang: string) => {
  const today = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  const [selectedDate, setSelectedDate] = useState(today);

  const weekStart = useMemo(() => getMonday(selectedDate), [selectedDate]);
  const days = useMemo(() => getWeekDays(weekStart, lang), [weekStart, lang]);

  const shiftSelectedDate = useCallback(
    (delta: number) =>
      setSelectedDate(prev => {
        const d = new Date(prev);
        d.setDate(d.getDate() + delta);
        return d;
      }),
    [],
  );

  const goToNextDay = useCallback(
    () => shiftSelectedDate(1),
    [shiftSelectedDate],
  );
  const goToPrevDay = useCallback(
    () => shiftSelectedDate(-1),
    [shiftSelectedDate],
  );

  const { panHandlers } = useHorizontalSwipe({
    onSwipeLeft: goToNextDay,
    onSwipeRight: goToPrevDay,
  });

  return {
    days,
    selectedDate,
    selectDate: setSelectedDate,
    isSelected: (date: Date) => isSameDay(date, selectedDate),
    panHandlers,
  };
};
