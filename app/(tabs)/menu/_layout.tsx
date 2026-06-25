import { Stack } from "expo-router";
import DietAllergiesProvider from "../../../src/contexts/providers/DietAllergiesProvider";
import MenuContextProvider from "../../../src/contexts/providers/MenuContextProvider";

const MenuLayout = () => {
  return (
    <MenuContextProvider>
      <DietAllergiesProvider>
        <Stack
          screenOptions={{
            headerShown: false,
          }}
        />
      </DietAllergiesProvider>
    </MenuContextProvider>
  );
};

export default MenuLayout;
