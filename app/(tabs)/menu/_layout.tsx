import { Stack } from "expo-router";
import DietAllergiesProvider from "../../../src/contexts/providers/DietAllergiesProvider";

const MenuLayout = () => {
  return (
    <DietAllergiesProvider>
      <Stack
        screenOptions={{
          headerShown: false,
        }}
      />
    </DietAllergiesProvider>
  );
};

export default MenuLayout;
