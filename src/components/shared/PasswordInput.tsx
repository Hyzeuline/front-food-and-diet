import { TextInput, TouchableOpacity, View } from "react-native";
import { Feather } from "@expo/vector-icons";
import { ui } from "../../../constants/theme/styles";
import { useToggle } from "../../hooks/shared/useToggle";

type Props = {
  value: string;
  onChangeText: (text: string) => void;
  onBlur: () => void;
  placeholder: string;
};

const PasswordInput = ({ value, onChangeText, onBlur, placeholder }: Props) => {
  const [showPassword, toggleShowPassword] = useToggle(false);

  return (
    <View className="self-stretch">
      <TextInput
        className={`${ui.user.inputAuth} ${ui.common.h3}`}
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        onBlur={onBlur}
        secureTextEntry={!showPassword}
        textContentType="oneTimeCode"
      />
      <TouchableOpacity className={ui.user.togglebutton} onPress={toggleShowPassword}>
        <Feather name={showPassword ? "eye-off" : "eye"} size={20} />
      </TouchableOpacity>
    </View>
  );
};

export default PasswordInput;
