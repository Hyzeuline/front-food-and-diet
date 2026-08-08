import { Menus } from "../../../src/components/menus/Menus";
import Screen from "../../../src/components/shared/Screen";

const MenuScreen = () => {
  return (
    <Screen bg="bg-background" scrollable={false} edges={["top"]}>
      <Menus />
    </Screen>
  );
};

export default MenuScreen;
