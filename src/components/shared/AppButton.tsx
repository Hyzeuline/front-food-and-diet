import { TouchableOpacity, Text, View } from "react-native";
import { shadows, ui } from "../../../constants/theme/styles";
import { ReactNode } from "react";

interface ButtonProps {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  icon?: ReactNode;
  distinctStyle?: string;
}

const AppButton = ({
  distinctStyle,
  label,
  onPress,
  disabled,
  icon,
}: ButtonProps) => {
  return (
    <TouchableOpacity
      className={`${ui.button} ${distinctStyle}`}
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
