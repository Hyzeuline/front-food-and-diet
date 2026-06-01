import { Stack } from "expo-router";
import { colors } from "../../constants/theme/colors";

const HomeLayout = () => {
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

export default HomeLayout;
