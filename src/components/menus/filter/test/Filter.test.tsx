import React from "react";
import { render, fireEvent } from "@testing-library/react-native";
import { Filter } from "../Filter";
import { DietAllergiesContext } from "../../../../contexts/DietAllergiesContext";
import { useGenerateMenu } from "../../../../hooks/menus/useGenerateMenu";

const t = (key: string) => key;
const mockGenerateMenu = jest.fn();

jest.mock("../../../../hooks/menus/useGenerateMenu", () => ({
  useGenerateMenu: jest.fn(),
}));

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
    MaterialCommunityIcons: ({ name }: { name: string }) => (
      <Text testID={`icon-${name}`}>{name}</Text>
    ),
    FontAwesome6: ({ name }: { name: string }) => (
      <Text testID={`icon-${name}`}>{name}</Text>
    ),
  };
});

const renderFilter = () =>
  render(
    <DietAllergiesContext.Provider
      value={{ diet: "omnivore", allergies: [], setDiet: jest.fn(), setAllergies: jest.fn() }}
    >
      <Filter />
    </DietAllergiesContext.Provider>,
  );

beforeEach(() => {
  jest.clearAllMocks();
  (useGenerateMenu as jest.Mock).mockReturnValue({
    mutate: mockGenerateMenu,
    isPending: false,
  });
});

describe("Filter - display", () => {
  it("should display the page title", () => {
    const { getByText } = renderFilter();
    expect(getByText(t("menus.enterFilters"))).toBeOnTheScreen();
  });

  it("should display the diet label", () => {
    const { getByText } = renderFilter();
    expect(getByText(t("menus.dietLabel"))).toBeOnTheScreen();
  });

  it("should display the allergies label", () => {
    const { getByText } = renderFilter();
    expect(getByText(t("menus.allergiesLabel"))).toBeOnTheScreen();
  });

  it("should display the generate button", () => {
    const { getByText } = renderFilter();
    expect(getByText(t("menus.generate"))).toBeOnTheScreen();
  });
});

describe("Filter - actions", () => {
  it("should call generateMenu when pressing the generate button", () => {
    const { getByText } = renderFilter();
    fireEvent.press(getByText(t("menus.generate")));
    expect(mockGenerateMenu).toHaveBeenCalled();
  });
});
