import React from "react";
import { render, fireEvent } from "@testing-library/react-native";
import { BackButton } from "../BackButton";
import { router } from "expo-router";

jest.mock("expo-router", () => ({
  router: { back: jest.fn() },
}));

jest.mock("@expo/vector-icons/Ionicons", () => {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { Text } = require("react-native");
  return ({ name }: { name: string }) => (
    <Text testID={`icon-${name}`}>{name}</Text>
  );
});

beforeEach(() => jest.clearAllMocks());

describe("BackButton", () => {
  it("should display the back icon", () => {
    const { getByTestId } = render(<BackButton />);
    expect(getByTestId("icon-chevron-back")).toBeOnTheScreen();
  });

  it("should call router.back when pressed", () => {
    const { getByTestId } = render(<BackButton />);
    fireEvent.press(getByTestId("icon-chevron-back"));
    expect(router.back).toHaveBeenCalled();
  });
});
