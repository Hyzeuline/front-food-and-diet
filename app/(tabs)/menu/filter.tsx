import { Filter } from "../../../src/components/menus/filter/Filter";
import Screen from "../../../src/components/shared/Screen";

const FilterScreen = () => {
  return (
    <Screen edges={["top"]}>
      <Filter />
    </Screen>
  );
};

export default FilterScreen;
