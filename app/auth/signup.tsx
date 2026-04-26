import { View, Text } from "react-native";
import { ui } from "../../constants/theme/styles";
import { SignUpForm } from "../../src/components/auth/SignUpForm";

const Signup = () => {
  return (
    <View className={ui.container}>
      <SignUpForm />
    </View>
  );
};
export default Signup;
