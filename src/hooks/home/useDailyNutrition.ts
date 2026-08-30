import { useContext } from "react";
import { AuthContext } from "../../contexts/AuthContext";
import { useDiaryEntries } from "../diaryFood/useDiaryEntries";
import { getBalanceLabel } from "../../utils/home/getBalanceLabel";

export const useDailyNutrition = () => {
  const { user } = useContext(AuthContext);
  const { data: entries = [], isLoading } = useDiaryEntries(
    user?.id ?? undefined,
    new Date(),
  );

  const scores = entries
    .map(entry => entry.analysis?.score)
    .filter((score): score is number => typeof score === "number");

  const average = scores.length
    ? scores.reduce((sum, score) => sum + score, 0) / scores.length
    : null;

  const analyzedCount = entries.filter(
    entry => entry.mealType !== "snack" && entry.analysis?.score != null,
  ).length;

  return {
    average,
    label: getBalanceLabel(average),
    analyzedCount,
    isLoading,
  };
};
