import { useMemo } from "react";
import { PanResponder } from "react-native";

const SWIPE_THRESHOLD = 50;
const VELOCITY_THRESHOLD = 0.5;
const DAYS_COUNT = 7;
const MIN_HORIZONTAL_DISTANCE = 10;

const isHorizontalSwipe = (dx: number, dy: number) =>
  Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > MIN_HORIZONTAL_DISTANCE;

export const useMenuSwipe = (setSelectedIndex: React.Dispatch<React.SetStateAction<number>>) => {
  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => false,
        onStartShouldSetPanResponderCapture: () => false,
        onMoveShouldSetPanResponder: (e, { dx, dy }) => isHorizontalSwipe(dx, dy),
        onMoveShouldSetPanResponderCapture: (e, { dx, dy }) =>
          isHorizontalSwipe(dx, dy),
        onPanResponderTerminationRequest: () => true,
        onShouldBlockNativeResponder: () => true,
        onPanResponderRelease: (e, { dx, vx }) => {
          const isSwipeLeft = dx < -SWIPE_THRESHOLD || (vx < -VELOCITY_THRESHOLD && dx < 0);
          const isSwipeRight = dx > SWIPE_THRESHOLD || (vx > VELOCITY_THRESHOLD && dx > 0);
          const delta = isSwipeLeft ? 1 : isSwipeRight ? -1 : 0;

          if (delta !== 0) {
            setSelectedIndex(prev => (prev + delta + DAYS_COUNT) % DAYS_COUNT);
          }
        },
      }),
    [setSelectedIndex],
  );

  return { panHandlers: panResponder.panHandlers };
};
