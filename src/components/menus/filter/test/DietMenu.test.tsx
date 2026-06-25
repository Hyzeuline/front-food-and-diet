import React from "react";
import { render, fireEvent } from "@testing-library/react-native";
import { DietMenu } from "../DietMenu";
import { DietAllergiesContext } from "../../../../contexts/DietAllergiesContext";

const t = (key: string) => key;
const mockSetDiet = jest.fn();

jest.mock("react-i18next", () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}));

jest.mock("@expo/vector-icons", () => {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { Text } = require("react-native");
  return {
    Ionicons: ({ name }: { name: string }) => (
      <Text testID={`icon-${name}`}>{name}</Text>
    ),
  };
});

const renderDietMenu = (diet = "omnivore") =>
  render(
    <DietAllergiesContext.Provider
      value={{ diet, allergies: [], setDiet: mockSetDiet, setAllergies: jest.fn() }}
    >
      <DietMenu />
    </DietAllergiesContext.Provider>,
  );

beforeEach(() => {
  jest.clearAllMocks();
});

describe("DietMenu - display", () => {
  it("should display the diet label", () => {
    const { getByText } = renderDietMenu();
    expect(getByText(t("menus.dietLabel"))).toBeOnTheScreen();
  });

  it("should display the current diet value in the button", () => {
    const { getByText } = renderDietMenu("omnivore");
    expect(getByText(t("menus.omnivore"))).toBeOnTheScreen();
  });

  it("should display chevron-down icon when dropdown is closed", () => {
    const { getByTestId } = renderDietMenu();
    expect(getByTestId("icon-chevron-down")).toBeOnTheScreen();
  });

  it("should not show dropdown options by default", () => {
    const { queryByText } = renderDietMenu();
    expect(queryByText(t("menus.vegetarian"))).toBeNull();
  });
});

describe("DietMenu - dropdown", () => {
  it("should open the dropdown when pressing the button", () => {
    const { getByText } = renderDietMenu();
    fireEvent.press(getByText(t("menus.omnivore")));
    expect(getByText(t("menus.vegetarian"))).toBeOnTheScreen();
  });

  it("should display chevron-up icon when dropdown is open", () => {
    const { getByText, getByTestId } = renderDietMenu();
    fireEvent.press(getByText(t("menus.omnivore")));
    expect(getByTestId("icon-chevron-up")).toBeOnTheScreen();
  });

  it("should close the dropdown after selecting an option", () => {
    const { getByText, queryByText } = renderDietMenu();
    fireEvent.press(getByText(t("menus.omnivore")));
    fireEvent.press(getByText(t("menus.vegetarian")));
    expect(queryByText(t("menus.vegetarian"))).toBeNull();
  });
});

describe("DietMenu - selection", () => {
  it("should call setDiet with 'vegetarian' when selecting vegetarian", () => {
    const { getByText } = renderDietMenu();
    fireEvent.press(getByText(t("menus.omnivore")));
    fireEvent.press(getByText(t("menus.vegetarian")));
    expect(mockSetDiet).toHaveBeenCalledWith("vegetarian");
  });
});
