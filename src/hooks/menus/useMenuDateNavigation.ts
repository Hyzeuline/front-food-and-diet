import { useCallback } from "react";
import { useHorizontalSwipe } from "../shared/useHorizontalSwipe";

const DAYS_COUNT = 7;

export const useMenuDateNavigation = (
  setSelectedIndex: React.Dispatch<React.SetStateAction<number>>,
) => {
  const onSwipeLeft = useCallback(
    () => setSelectedIndex(prev => (prev + 1) % DAYS_COUNT),
    [setSelectedIndex],
  );
  const onSwipeRight = useCallback(
    () => setSelectedIndex(prev => (prev - 1 + DAYS_COUNT) % DAYS_COUNT),
    [setSelectedIndex],
  );

  return useHorizontalSwipe({ onSwipeLeft, onSwipeRight });
};
