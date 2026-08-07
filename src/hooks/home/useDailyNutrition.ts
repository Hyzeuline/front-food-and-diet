import { useContext } from "react";
import { AuthContext } from "../../contexts/AuthContext";
import { useDiaryEntries } from "../diaryFood/useDiaryEntries";
import { parseNutriScore } from "../../utils/home/parseNutriScore";
import { getBalanceLabel } from "../../utils/home/getBalanceLabel";

export const useDailyNutrition = () => {
  const { user } = useContext(AuthContext);
  const { data: entries = [], isLoading } = useDiaryEntries(
    user?.id ?? undefined,
    new Date(),
  );

  const scores = entries
    .map(entry => parseNutriScore(entry.analysis))
    .filter((score): score is number => score !== null);

  const average = scores.length
    ? scores.reduce((sum, score) => sum + score, 0) / scores.length
    : null;

  return {
    average,
    label: getBalanceLabel(average),
    analyzedCount: scores.length,
    isLoading,
  };
};
