import { TouchableOpacity, Text, View } from "react-native";
import { shadows, ui } from "../../../constants/theme/styles";
import { ReactNode } from "react";

interface ButtonProps {
  bg: string;
  label: string;
  onPress: () => void;
  disabled?: boolean;
  icon?: ReactNode;
  size?: string;
}

const AppButton = ({
  bg,
  label,
  onPress,
  disabled,
  icon,
  size,
}: ButtonProps) => {
  return (
    <TouchableOpacity
      className={`${ui.button} ${bg} ${size}`}
      style={shadows.bottomRight}
      onPress={onPress}
      disabled={disabled}
    >
      <Text className={ui.buttonLabel}>{label}</Text>
      <View>{icon}</View>
    </TouchableOpacity>
  );
};

export default AppButton;
