import { Text, TouchableOpacity, View } from "react-native";
import { router } from "expo-router";
import { ui } from "../../../constants/theme/styles";

interface TProps {
  text: string;
  linkLabel: string;
  to: Parameters<typeof router.navigate>[0];
}

const AuthRedirect = ({ text, linkLabel, to }: TProps) => (
  <View className={ui.authForm.redirect}>
    <Text className={ui.authForm.redirectText}>{text}</Text>
    <TouchableOpacity onPress={() => router.navigate(to)}>
      <Text className={ui.authForm.redirectLink}>{linkLabel}</Text>
    </TouchableOpacity>
  </View>
);

export default AuthRedirect;
