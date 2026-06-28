import { useRef } from "react";
import { PanResponder } from "react-native";

const SWIPE_THRESHOLD = 50;
const VELOCITY_THRESHOLD = 0.5;
const DAYS_COUNT = 7;
const MIN_HORIZONTAL_DISTANCE = 10;

const isHorizontalSwipe = (dx: number, dy: number) =>
  Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > MIN_HORIZONTAL_DISTANCE;

export const useMenuSwipe = (setSelectedIndex: (index: number) => void) => {
  const selectedIndexRef = useRef(0);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => false,
      onStartShouldSetPanResponderCapture: () => false,
      onMoveShouldSetPanResponder: (e, { dx, dy }) => isHorizontalSwipe(dx, dy),
      onMoveShouldSetPanResponderCapture: (e, { dx, dy }) =>
        isHorizontalSwipe(dx, dy),
      onPanResponderTerminationRequest: () => true,
      onShouldBlockNativeResponder: () => true,
      onPanResponderRelease: (e, { dx, vx }) => {
        const isSwipeLeft = dx < -SWIPE_THRESHOLD || vx < -VELOCITY_THRESHOLD;
        const isSwipeRight = dx > SWIPE_THRESHOLD || vx > VELOCITY_THRESHOLD;
        const delta = isSwipeLeft ? 1 : isSwipeRight ? -1 : 0;

        if (delta !== 0) {
          setSelectedIndex(
            (selectedIndexRef.current + delta + DAYS_COUNT) % DAYS_COUNT,
          );
        }
      },
    }),
  ).current;

  return { panHandlers: panResponder.panHandlers, selectedIndexRef };
};
