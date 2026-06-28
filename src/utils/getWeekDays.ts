type WeekDay = {
  id: number;
  day: string;
  number: number;
};

export const getWeekDays = (from: Date, locale: string): WeekDay[] => {
  const days: WeekDay[] = [];
  for (let i = 0; i < 7; i++) {
    const date = new Date(from);
    date.setDate(from.getDate() + i);
    days.push({
      id: i,
      day: date.toLocaleDateString(locale, { weekday: "short" }),
      number: date.getDate(),
    });
  }
  return days;
};
