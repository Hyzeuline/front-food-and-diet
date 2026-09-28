import { Text } from "react-native";
import { render, fireEvent } from "@testing-library/react-native";
import IconButton from "../IconButton";

describe("IconButton - display", () => {
  it("should display the icon", () => {
    const { getByTestId } = render(
      <IconButton
        onPress={jest.fn()}
        accessibilityLabel="add"
        icon={<Text testID="test-icon">icon</Text>}
      />,
    );
    expect(getByTestId("test-icon")).toBeOnTheScreen();
  });

  it("should expose the accessibility label", () => {
    const { getByLabelText } = render(
      <IconButton
        onPress={jest.fn()}
        accessibilityLabel="add"
        icon={<Text testID="test-icon">icon</Text>}
      />,
    );
    expect(getByLabelText("add")).toBeOnTheScreen();
  });
});

describe("IconButton - interactions", () => {
  it("should call onPress when pressed", () => {
    const onPress = jest.fn();
    const { getByLabelText } = render(
      <IconButton
        onPress={onPress}
        accessibilityLabel="add"
        icon={<Text>icon</Text>}
      />,
    );
    fireEvent.press(getByLabelText("add"));
    expect(onPress).toHaveBeenCalled();
  });

  it("should not call onPress when disabled", () => {
    const onPress = jest.fn();
    const { getByLabelText } = render(
      <IconButton
        onPress={onPress}
        accessibilityLabel="add"
        disabled
        icon={<Text>icon</Text>}
      />,
    );
    fireEvent.press(getByLabelText("add"));
    expect(onPress).not.toHaveBeenCalled();
  });
});
