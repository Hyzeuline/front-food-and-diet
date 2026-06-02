import { Redirect, Stack } from "expo-router";
import { colors } from "../../constants/theme/colors";
import { useContext } from "react";
import { AuthContext } from "../../src/contexts/AuthContext";

const UserLayout = () => {
  const { isAuthenticated, isLoading } = useContext(AuthContext);

  if (isLoading) return null;
  if (!isAuthenticated) return <Redirect href="/" />;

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

export default UserLayout;
