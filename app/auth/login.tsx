import { useTranslation } from "react-i18next";
import { View, Text } from "react-native";

const Login = () => {
  const { t } = useTranslation();
  return (
    <View>
      <Text>{t("appName")}</Text>
    </View>
  );
};
export default Login;
