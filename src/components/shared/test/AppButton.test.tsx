import React from "react";
import { Text } from "react-native";
import { render, fireEvent } from "@testing-library/react-native";
import AppButton from "../AppButton";

jest.mock("@expo/vector-icons");

describe("AppButton - display", () => {
  it("should display the label", () => {
    const { getByText } = render(
      <AppButton label="Click me" onPress={jest.fn()} />,
    );
    expect(getByText("Click me")).toBeOnTheScreen();
  });

  it("should display the icon when provided", () => {
    const { getByTestId } = render(
      <AppButton
        label="Click me"
        onPress={jest.fn()}
        icon={<Text testID="test-icon">icon</Text>}
      />,
    );
    expect(getByTestId("test-icon")).toBeOnTheScreen();
  });
});

describe("AppButton - interactions", () => {
  it("should call onPress when pressed", () => {
    const mockPress = jest.fn();
    const { getByText } = render(
      <AppButton label="Click me" onPress={mockPress} />,
    );
    fireEvent.press(getByText("Click me"));
    expect(mockPress).toHaveBeenCalled();
  });

  it("should not call onPress when disabled", () => {
    const mockPress = jest.fn();
    const { getByText } = render(
      <AppButton label="Click me" onPress={mockPress} disabled />,
    );
    fireEvent.press(getByText("Click me"));
    expect(mockPress).not.toHaveBeenCalled();
  });
});
