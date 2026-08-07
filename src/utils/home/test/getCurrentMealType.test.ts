import { getCurrentMealType } from "../getCurrentMealType";

const at = (h: number, m = 0) => new Date(2026, 0, 1, h, m);

describe("getCurrentMealType", () => {
  it("should return breakfast before 10:30", () => {
    expect(getCurrentMealType(at(8))).toBe("breakfast");
    expect(getCurrentMealType(at(10, 29))).toBe("breakfast");
  });

  it("should return lunch from 10:30 until 14:30", () => {
    expect(getCurrentMealType(at(10, 30))).toBe("lunch");
    expect(getCurrentMealType(at(12))).toBe("lunch");
    expect(getCurrentMealType(at(14, 29))).toBe("lunch");
  });

  it("should return dinner from 14:30 onwards", () => {
    expect(getCurrentMealType(at(14, 30))).toBe("dinner");
    expect(getCurrentMealType(at(20))).toBe("dinner");
  });
});
