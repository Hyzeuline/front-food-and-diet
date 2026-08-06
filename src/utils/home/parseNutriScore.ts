export const parseNutriScore = (analysis: string | null): number | null => {
  const match = analysis?.match(/(\d+(?:[.,]\d+)?)\s*\/\s*5/);
  if (!match) return null;
  const score = parseFloat(match[1].replace(",", "."));
  return Number.isFinite(score) ? Math.min(5, Math.max(0, score)) : null;
};
