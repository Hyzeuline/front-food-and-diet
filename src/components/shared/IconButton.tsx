import { TouchableOpacity, View } from "react-native";
import { ReactNode } from "react";

interface IconButtonProps {
  icon: ReactNode;
  onPress: () => void;
  className?: string;
  accessibilityLabel: string;
  disabled?: boolean;
}

const IconButton = ({
  icon,
  onPress,
  className,
  accessibilityLabel,
  disabled,
}: IconButtonProps) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      accessibilityLabel={accessibilityLabel}
      disabled={disabled}
    >
      <View className={className}>
        {icon}
      </View>
    </TouchableOpacity>
  );
};

export default IconButton;
