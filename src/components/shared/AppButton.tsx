import { TouchableOpacity, Text, View } from "react-native";
import { ui } from "../../../constants/theme/styles";
import { ReactNode } from "react";

interface ButtonProps {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  icon?: ReactNode;
  className?: string;
  labelStyle?: string;
  noShadow?: boolean;
}

const cn = (...classes: (string | false | undefined)[]) =>
  classes.filter(Boolean).join(" ");

const AppButton = ({
  className,
  label,
  labelStyle,
  onPress,
  disabled,
  icon,
  noShadow,
}: ButtonProps) => {
  return (
    <TouchableOpacity
      className={cn(
        ui.common.button,
        !noShadow && "shadow-bottomRight",
        className,
        disabled && "opacity-50",
      )}
      onPress={onPress}
      disabled={disabled}
    >
      <Text className={labelStyle ?? ui.common.buttonLabel}>{label}</Text>
      {icon && <View>{icon}</View>}
    </TouchableOpacity>
  );
};

export default AppButton;
