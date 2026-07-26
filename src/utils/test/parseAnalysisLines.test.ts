import { parseAnalysisLines } from "../parseAnalysisLines";

describe("parseAnalysisLines", () => {
  it("should split into trimmed, non-empty lines", () => {
    const result = parseAnalysisLines("Bonjour\n\n  Salut  \n");
    expect(result.map(line => line.text)).toEqual(["Bonjour", "Salut"]);
  });

  it("should detect bullet lines (- or •) and strip the prefix", () => {
    expect(parseAnalysisLines("- Protéines\n• Légumes")).toEqual([
      { isBullet: true, text: "Protéines" },
      { isBullet: true, text: "Légumes" },
    ]);
  });

  it("should mark a non-bullet line as text", () => {
    expect(parseAnalysisLines("Résumé du repas")).toEqual([
      { isBullet: false, text: "Résumé du repas" },
    ]);
  });

  it("should return an empty array for blank input", () => {
    expect(parseAnalysisLines("\n   \n")).toEqual([]);
  });
});
