import { render, fireEvent } from "@testing-library/react-native";
import { DateItem } from "../DateItem";

const defaultProps = {
  day: "lun.",
  number: 3,
  month: "août",
  selected: false,
  onPress: jest.fn(),
};

const renderDateItem = (props = {}) =>
  render(<DateItem {...defaultProps} {...props} />);

beforeEach(() => jest.clearAllMocks());

describe("DateItem - display", () => {
  it("should display the day abbreviation", () => {
    const { getByText } = renderDateItem();
    expect(getByText("lun.")).toBeOnTheScreen();
  });

  it("should display the day number", () => {
    const { getByText } = renderDateItem();
    expect(getByText("3")).toBeOnTheScreen();
  });

  it("should display the month", () => {
    const { getByText } = renderDateItem();
    expect(getByText("août")).toBeOnTheScreen();
  });
});

describe("DateItem - actions", () => {
  it("should call onPress when pressed", () => {
    const onPress = jest.fn();
    const { getByText } = renderDateItem({ onPress });
    fireEvent.press(getByText("lun."));
    expect(onPress).toHaveBeenCalled();
  });
});
