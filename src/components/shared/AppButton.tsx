import { TouchableOpacity, Text, View } from "react-native";
import { shadows, ui } from "../../../constants/theme/styles";
import { ReactNode } from "react";

interface ButtonProps {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  icon?: ReactNode;
  distinctStyle?: string;
  labelStyle?: string;
}

const AppButton = ({
  distinctStyle,
  label,
  labelStyle,
  onPress,
  disabled,
  icon,
}: ButtonProps) => {
  return (
    <TouchableOpacity
      className={`${ui.common.button} ${distinctStyle} ${disabled && "opacity-50"}`}
      style={shadows.bottomRight}
      onPress={onPress}
      disabled={disabled}
    >
      <Text className={labelStyle ?? ui.common.buttonLabel}>{label}</Text>
      <View>{icon}</View>
    </TouchableOpacity>
  );
};

export default AppButton;
