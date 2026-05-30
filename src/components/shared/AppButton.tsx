import { TouchableOpacity, Text } from "react-native";
import { shadows, ui } from "../../../constants/theme/styles";

interface ButtonProps {
  bg: string;
  label: string;
  onPress: () => void;
  disabled?: boolean;
}

const AppButton = ({ bg, label, onPress, disabled }: ButtonProps) => {
  return (
    <TouchableOpacity
      className={`${ui.button} ${bg}`}
      style={shadows.bottomRight}
      onPress={onPress}
      disabled={disabled}
    >
      <Text className={ui.buttonLabel}>{label}</Text>
    </TouchableOpacity>
  );
};

export default AppButton;
