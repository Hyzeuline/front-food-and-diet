import type { ReactNode } from "react";
import { Text } from "react-native";
import { render } from "@testing-library/react-native";
import Screen from "../Screen";

jest.mock("react-native-safe-area-context", () => ({
  SafeAreaView: ({ children }: { children: ReactNode }) => children,
}));

describe("Screen", () => {
  it("should render its children", () => {
    const { getByText } = render(
      <Screen>
        <Text>Content</Text>
      </Screen>,
    );
    expect(getByText("Content")).toBeOnTheScreen();
  });

  it("should render multiple children", () => {
    const { getByText } = render(
      <Screen>
        <Text>First</Text>
        <Text>Second</Text>
      </Screen>,
    );
    expect(getByText("First")).toBeOnTheScreen();
    expect(getByText("Second")).toBeOnTheScreen();
  });
});
