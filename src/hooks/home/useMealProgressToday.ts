import { useContext } from "react";
import { AuthContext } from "../../contexts/AuthContext";
import { useDiaryEntries } from "../diaryFood/useDiaryEntries";
import { isMainMealType } from "../../utils/home/getCurrentMealType";

export const TOTAL_MEALS_PER_DAY = 3;

export const useMealProgressToday = () => {
  const { user } = useContext(AuthContext);
  const { data: entries = [], isLoading } = useDiaryEntries(
    user?.id ?? undefined,
    new Date(),
  );

  const logged = new Set(
    entries.map(entry => entry.mealType).filter(isMainMealType),
  ).size;

  return { logged, total: TOTAL_MEALS_PER_DAY, isLoading };
};
