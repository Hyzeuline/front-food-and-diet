export type DiaryEntry = {
  id: number;
  date: string;
  mealType: "breakfast" | "lunch" | "dinner" | "snack";
  description: string | null;
  photos: string[];
  analysis: string | null;
};
