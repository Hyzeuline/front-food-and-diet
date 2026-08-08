export type DiaryEntry = {
  id: number;
  date: string;
  mealType: "breakfast" | "lunch" | "dinner" | "snack";
  description: string | null;
  photos: string[];
  fromMenu: boolean;
  analysis: string | null;
};
