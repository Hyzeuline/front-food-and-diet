import { ReactNode } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { Feather } from "@expo/vector-icons";
import { ui } from "../../../constants/theme/styles";
import { colors } from "../../../constants/theme/colors";

interface TProps {
  value: boolean;
  onValueChange: (value: boolean) => void;
  testID?: string;
  children: ReactNode;
}

const Checkbox = ({ value, onValueChange, testID, children }: TProps) => (
  <View className={ui.authForm.checkboxRow}>
    <TouchableOpacity
      testID={testID}
      activeOpacity={1}
      onPress={() => onValueChange(!value)}
    >
      <View
        className={`${ui.authForm.checkbox} ${value ? ui.authForm.checkboxChecked : ""}`}
      >
        {value && <Feather name="check" size={16} color={colors.iconOnAccent} />}
      </View>
    </TouchableOpacity>
    <Text className={ui.authForm.checkboxLabel}>{children}</Text>
  </View>
);

export default Checkbox;
