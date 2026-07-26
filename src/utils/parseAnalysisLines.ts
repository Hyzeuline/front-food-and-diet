const BULLET_PREFIX = /^[-•]\s*/;

export interface AnalysisLine {
  isBullet: boolean;
  text: string;
}

export const parseAnalysisLines = (analysis: string): AnalysisLine[] =>
  analysis
    .split("\n")
    .map(line => line.trim())
    .filter(Boolean)
    .map(line => ({
      isBullet: BULLET_PREFIX.test(line),
      text: line.replace(BULLET_PREFIX, ""),
    }));
