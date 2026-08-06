import { ReactNode } from "react";
import { View } from "react-native";
import { AnimatedCircularProgress } from "react-native-circular-progress";

type ProgressRingProps = {
  progress: number;
  color: string;
  trackColor: string;
  size?: number;
  strokeWidth?: number;
  children?: ReactNode;
};

const ProgressRing = ({
  progress,
  color,
  trackColor,
  size = 96,
  strokeWidth = 10,
  children,
}: ProgressRingProps) => {
  const clamped = Math.max(0, Math.min(1, progress));

  return (
    <AnimatedCircularProgress
      size={size}
      width={strokeWidth}
      fill={clamped * 100}
      tintColor={color}
      backgroundColor={trackColor}
      rotation={0}
      lineCap="round"
    >
      {() => (
        <View className="items-center justify-center">{children}</View>
      )}
    </AnimatedCircularProgress>
  );
};

export default ProgressRing;
