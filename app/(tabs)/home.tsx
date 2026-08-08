import Screen from "../../src/components/shared/Screen";
import { Home } from "../../src/components/home/Home";

const HomeScreen = () => {
  return (
    <Screen scrollable={false} edges={["top"]}>
      <Home />
    </Screen>
  );
};

export default HomeScreen;
