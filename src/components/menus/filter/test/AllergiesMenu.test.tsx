import React from "react";
import { render, fireEvent } from "@testing-library/react-native";
import { AllergiesMenu } from "../AllergiesMenu";
import { DietAllergiesContext } from "../../../../contexts/DietAllergiesContext";

const t = (key: string) => key;
const mockSetAllergies = jest.fn();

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

const renderAllergiesMenu = (allergies: string[] = []) =>
  render(
    <DietAllergiesContext.Provider
      value={{
        diet: "omnivore",
        allergies,
        setDiet: jest.fn(),
        setAllergies: mockSetAllergies,
      }}
    >
      <AllergiesMenu />
    </DietAllergiesContext.Provider>,
  );

beforeEach(() => {
  jest.clearAllMocks();
});

describe("AllergiesMenu - display", () => {
  it("should display the allergies label", () => {
    const { getByText } = renderAllergiesMenu();
    expect(getByText(t("menus.allergiesLabel"))).toBeOnTheScreen();
  });

  it("should display 'Aucune' when no allergies are selected", () => {
    const { getByText } = renderAllergiesMenu([]);
    expect(getByText(t("menus.none"))).toBeOnTheScreen();
  });

  it("should display the allergy name in the button when one is selected", () => {
    const { getAllByText } = renderAllergiesMenu(["gluten"]);
    expect(getAllByText(t("menus.gluten"))[0]).toBeOnTheScreen();
  });

  it("should display a badge with count when 2+ allergies are selected", () => {
    const { getByText } = renderAllergiesMenu(["gluten", "milk"]);
    expect(getByText("2")).toBeOnTheScreen();
  });

  it("should not show the clear button when no allergies are selected", () => {
    const { queryByTestId } = renderAllergiesMenu([]);
    expect(queryByTestId("icon-close-circle")).toBeNull();
  });

  it("should show the clear button when at least one allergy is selected", () => {
    const { getByTestId } = renderAllergiesMenu(["gluten"]);
    expect(getByTestId("icon-close-circle")).toBeOnTheScreen();
  });
});

describe("AllergiesMenu - selection", () => {
  it("should open the dropdown when pressing the button", () => {
    const { getByText } = renderAllergiesMenu();
    fireEvent.press(getByText(t("menus.none")));
    expect(getByText(t("menus.gluten"))).toBeOnTheScreen();
  });

  it("should call setAllergies with the selected allergy", () => {
    const { getByText } = renderAllergiesMenu();
    fireEvent.press(getByText(t("menus.none")));
    fireEvent.press(getByText(t("menus.gluten")));
    expect(mockSetAllergies).toHaveBeenCalledWith(["gluten"]);
  });

  it("should call setAllergies([]) when pressing the clear button", () => {
    const { getByTestId } = renderAllergiesMenu(["gluten"]);
    fireEvent.press(getByTestId("icon-close-circle"));
    expect(mockSetAllergies).toHaveBeenCalledWith([]);
  });
});
