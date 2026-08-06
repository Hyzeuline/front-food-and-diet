import { assignMenuDates } from "../assignMenuDates";
import { type DayResponse, type DishResponse } from "../../../types/menu";

const dish = (id: number): DishResponse => ({
  id,
  titleFr: `Plat ${id}`,
  titleEn: `Dish ${id}`,
  imageUrl: null,
  recipeId: null,
});

const day = (n: number): DayResponse => ({
  day: n,
  breakfast: { meal: dish(n), fruit: dish(n) },
  lunch: { maindish: dish(n), garniture: null, starter: null, dessert: null },
  dinner: { maindish: dish(n), garniture: null, starter: null, dessert: null },
});

describe("assignMenuDates", () => {
  it("should assign the base date to the first day", () => {
    const from = new Date(2024, 0, 15);
    const menu = assignMenuDates([day(0)], from);
    expect(menu[0].date).toBe("2024-01-15");
  });

  it("should increment the date by one day per index", () => {
    const from = new Date(2024, 0, 15);
    const menu = assignMenuDates([day(0), day(1), day(2)], from);
    expect(menu.map(d => d.date)).toEqual([
      "2024-01-15",
      "2024-01-16",
      "2024-01-17",
    ]);
  });

  it("should roll over month boundaries", () => {
    const from = new Date(2024, 0, 30);
    const menu = assignMenuDates([day(0), day(1), day(2)], from);
    expect(menu.map(d => d.date)).toEqual([
      "2024-01-30",
      "2024-01-31",
      "2024-02-01",
    ]);
  });

  it("should keep the original day data", () => {
    const from = new Date(2024, 0, 15);
    const source = day(0);
    const [result] = assignMenuDates([source], from);
    expect(result).toMatchObject({ ...source, date: "2024-01-15" });
  });

  it("should not mutate the base date", () => {
    const from = new Date(2024, 0, 15);
    assignMenuDates([day(0), day(1)], from);
    expect(from).toEqual(new Date(2024, 0, 15));
  });

  it("should return an empty array for an empty menu", () => {
    expect(assignMenuDates([], new Date(2024, 0, 15))).toEqual([]);
  });
});
