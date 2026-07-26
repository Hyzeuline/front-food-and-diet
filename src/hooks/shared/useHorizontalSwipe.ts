import { useMemo } from "react";
import { PanResponder } from "react-native";

const SWIPE_THRESHOLD = 50;
const VELOCITY_THRESHOLD = 0.5;
const MIN_HORIZONTAL_DISTANCE = 10;

const isHorizontalSwipe = (dx: number, dy: number) =>
  Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > MIN_HORIZONTAL_DISTANCE;

interface UseHorizontalSwipeParams {
  onSwipeLeft: () => void;
  onSwipeRight: () => void;
}

export const useHorizontalSwipe = ({
  onSwipeLeft,
  onSwipeRight,
}: UseHorizontalSwipeParams) => {
  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => false,
        onStartShouldSetPanResponderCapture: () => false,
        onMoveShouldSetPanResponder: (_, { dx, dy }) => isHorizontalSwipe(dx, dy),
        onMoveShouldSetPanResponderCapture: (_, { dx, dy }) =>
          isHorizontalSwipe(dx, dy),
        onPanResponderTerminationRequest: () => true,
        onShouldBlockNativeResponder: () => true,
        onPanResponderRelease: (_, { dx, vx }) => {
          const isSwipeLeft =
            dx < -SWIPE_THRESHOLD || (vx < -VELOCITY_THRESHOLD && dx < 0);
          const isSwipeRight =
            dx > SWIPE_THRESHOLD || (vx > VELOCITY_THRESHOLD && dx > 0);
          if (isSwipeLeft) onSwipeLeft();
          else if (isSwipeRight) onSwipeRight();
        },
      }),
    [onSwipeLeft, onSwipeRight],
  );

  return { panHandlers: panResponder.panHandlers };
};
