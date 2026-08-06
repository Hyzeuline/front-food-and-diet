import { buildMealPayload } from "../buildMealPayload";

const base = {
  date: new Date("2026-07-26T00:00:00Z"),
  mealType: "lunch" as const,
  photos: [] as string[],
};

describe("buildMealPayload", () => {
  it("should trim the description", () => {
    const payload = buildMealPayload({ ...base, description: "  salade  " });
    expect(payload.description).toBe("salade");
  });

  it("should return null for an empty or whitespace description", () => {
    expect(buildMealPayload({ ...base, description: "" }).description).toBeNull();
    expect(
      buildMealPayload({ ...base, description: "   " }).description,
    ).toBeNull();
  });

  it("should keep an empty photos array as an empty array", () => {
    expect(buildMealPayload({ ...base, description: "x" }).photos).toEqual([]);
  });

  it("should pass non-empty photos through unchanged", () => {
    const photos = ["file://a.jpg", "https://b.jpg"];
    expect(
      buildMealPayload({ ...base, description: "x", photos }).photos,
    ).toEqual(photos);
  });

  it("should keep date and mealType", () => {
    const payload = buildMealPayload({ ...base, description: "x" });
    expect(payload.date).toBe(base.date);
    expect(payload.mealType).toBe("lunch");
  });
});
