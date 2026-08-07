import { parseNutriScore } from "../parseNutriScore";

const analysis = (score: string) =>
  `Le score nutritionnel de ton assiette est de ${score}/5\n\nMa recommandation :\n- Conseil 1\n- Conseil 2`;

describe("parseNutriScore", () => {
  it("should extract an integer score from the analysis text", () => {
    expect(parseNutriScore(analysis("4"))).toBe(4);
  });

  it("should extract a decimal score (dot or comma)", () => {
    expect(parseNutriScore(analysis("4.5"))).toBe(4.5);
    expect(parseNutriScore(analysis("3,5"))).toBe(3.5);
  });

  it("should tolerate spaces around the slash", () => {
    expect(parseNutriScore("Score : 2 / 5")).toBe(2);
  });

  it("should clamp the score between 0 and 5", () => {
    expect(parseNutriScore("note 7/5")).toBe(5);
  });

  it("should return null when there is no score", () => {
    expect(parseNutriScore("Repas équilibré")).toBeNull();
  });

  it("should return null for null or empty input", () => {
    expect(parseNutriScore(null)).toBeNull();
    expect(parseNutriScore("")).toBeNull();
  });
});
