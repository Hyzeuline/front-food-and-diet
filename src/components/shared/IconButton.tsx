import { TouchableOpacity } from "react-native";
import { ReactNode } from "react";

interface IconButtonProps {
  icon: ReactNode;
  onPress: () => void;
  className?: string;
  accessibilityLabel?: string;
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
      className={className}
      onPress={onPress}
      accessibilityLabel={accessibilityLabel}
      disabled={disabled}
    >
      {icon}
    </TouchableOpacity>
  );
};

export default IconButton;
