import { Stack } from "expo-router";
import { colors } from "../../constants/theme/colors";

const AuthLayout = () => {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: {
          backgroundColor: colors.background,
        },
      }}
    />
  );
};

export default AuthLayout;
