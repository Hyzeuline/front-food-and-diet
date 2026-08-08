import { render, fireEvent } from "@testing-library/react-native";
import { EmptyStateDiary } from "../EmptyStateDiary";

jest.mock("react-i18next");
jest.mock("@expo/vector-icons");
jest.mock("@expo/vector-icons/MaterialIcons", () => ({
  __esModule: true,
  default: () => null,
}));
jest.mock("@expo/vector-icons/Entypo", () => ({
  __esModule: true,
  default: () => null,
}));

describe("EmptyStateDiary", () => {
  it("should display the empty state message", () => {
    const { getByText } = render(<EmptyStateDiary onAddMeal={jest.fn()} />);
    expect(getByText("diary.emptyState")).toBeOnTheScreen();
  });

  it("should call onAddMeal when pressing the add button", () => {
    const onAddMeal = jest.fn();
    const { getByLabelText } = render(<EmptyStateDiary onAddMeal={onAddMeal} />);
    fireEvent.press(getByLabelText("diary.addMeal"));
    expect(onAddMeal).toHaveBeenCalled();
  });
});
