import { getLocalTitle, getLocalTitleIfExists } from "../getLocalTitle";
import { type DishResponse } from "../../types/menu";

const dish: DishResponse = {
  id: 1,
  titleFr: "Poulet rôti",
  titleEn: "Roast chicken",
  imageUrl: null,
  recipeId: null,
};

describe("getLocalTitle", () => {
  it("should return the French title when language is fr", () => {
    expect(getLocalTitle(dish, "fr")).toBe("Poulet rôti");
  });

  it("should return the English title when language is en", () => {
    expect(getLocalTitle(dish, "en")).toBe("Roast chicken");
  });

  it("should return the English title for any non-fr language", () => {
    expect(getLocalTitle(dish, "es")).toBe("Roast chicken");
  });
});

describe("getLocalTitleIfExists", () => {
  it("should return the localized title when dish is provided", () => {
    expect(getLocalTitleIfExists(dish, "fr")).toBe("Poulet rôti");
  });

  it("should return a falsy value when dish is null", () => {
    expect(getLocalTitleIfExists(null, "fr")).toBeFalsy();
  });
});
