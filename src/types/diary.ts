export type DiaryAnalysis = {
  score: number | null;
  advices: string[];
};

export type DiaryEntry = {
  id: number;
  date: string;
  mealType: "breakfast" | "lunch" | "dinner" | "snack";
  description: string | null;
  photos: string[];
  fromMenu: boolean;
  analysis: DiaryAnalysis | null;
};
