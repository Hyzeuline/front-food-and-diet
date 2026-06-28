import { getWeekDays } from "../getWeekDays";

const FIXED_DATE = new Date("2024-01-01T12:00:00Z");

describe("getWeekDays", () => {
  it("should return 7 days", () => {
    const days = getWeekDays(FIXED_DATE, "fr");
    expect(days).toHaveLength(7);
  });

  it("should start on the given date", () => {
    const days = getWeekDays(FIXED_DATE, "fr");
    expect(days[0].number).toBe(1);
  });

  it("should increment the day number for each entry", () => {
    const days = getWeekDays(FIXED_DATE, "fr");
    for (let i = 0; i < 7; i++) {
      expect(days[i].number).toBe(FIXED_DATE.getDate() + i);
    }
  });

  it("should assign sequential ids starting from 0", () => {
    const days = getWeekDays(FIXED_DATE, "fr");
    days.forEach((item, index) => {
      expect(item.id).toBe(index);
    });
  });

  it("should not mutate the original date", () => {
    const date = new Date("2024-06-15T00:00:00Z");
    const original = date.getDate();
    getWeekDays(date, "fr");
    expect(date.getDate()).toBe(original);
  });
});
