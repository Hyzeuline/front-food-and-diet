import { TextInput, TouchableOpacity, View } from "react-native";
import { Feather } from "@expo/vector-icons";
import { ui } from "../../../constants/theme/styles";
import { useToggle } from "../../hooks/shared/useToggle";

type Props = {
  value: string;
  onChangeText: (text: string) => void;
  onBlur: () => void;
  testID?: string;
};

const PasswordInput = ({ value, onChangeText, onBlur, testID }: Props) => {
  const [showPassword, toggleShowPassword] = useToggle(false);

  return (
    <View className="self-stretch">
      <TextInput
        testID={testID}
        className={ui.authForm.input}
        value={value}
        onChangeText={onChangeText}
        onBlur={onBlur}
        secureTextEntry={!showPassword}
        textContentType="oneTimeCode"
      />
      <TouchableOpacity className={ui.authForm.togglebutton} onPress={toggleShowPassword}>
        <Feather name={showPassword ? "eye-off" : "eye"} size={20} />
      </TouchableOpacity>
    </View>
  );
};

export default PasswordInput;
