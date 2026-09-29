import { toLocalDateString } from "../formatDate";

describe("toLocalDateString", () => {
  it("should format a standard date correctly", () => {
    expect(toLocalDateString(new Date("2026-06-25T00:00:00Z"))).toBe("2026-06-25");
  });

  it("should pad month with leading zero when month < 10", () => {
    expect(toLocalDateString(new Date(2026, 0, 15))).toBe("2026-01-15");
  });

  it("should pad day with leading zero when day < 10", () => {
    expect(toLocalDateString(new Date(2026, 5, 5))).toBe("2026-06-05");
  });

  it("should handle end of year correctly", () => {
    expect(toLocalDateString(new Date(2026, 11, 31))).toBe("2026-12-31");
  });

  it("should handle beginning of year correctly", () => {
    expect(toLocalDateString(new Date(2026, 0, 1))).toBe("2026-01-01");
  });
});
