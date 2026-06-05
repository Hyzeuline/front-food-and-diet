import React from "react";
import { render, fireEvent } from "@testing-library/react-native";
import { LanguageMenu } from "../LanguageMenu";
import { useLanguage } from "../../../hooks/profil/useLanguage";

const t = (key: string) => key;

const mockChangeLanguage = jest.fn();

jest.mock("../../../hooks/profil/useLanguage", () => ({
  useLanguage: jest.fn(),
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
  };
});

beforeEach(() => {
  jest.clearAllMocks();
  (useLanguage as jest.Mock).mockReturnValue({
    currentLanguage: "fr",
    changeLanguage: mockChangeLanguage,
  });
});

describe("LanguageMenu - display", () => {
  it("should display the language title", () => {
    const { getByText } = render(<LanguageMenu />);
    expect(getByText(t("profil.languageTitle"))).toBeOnTheScreen();
  });

  it("should display the current language label in the button", () => {
    const { getByText } = render(<LanguageMenu />);
    expect(getByText(t("profil.french"))).toBeOnTheScreen();
  });

  it("should display chevron-down icon when dropdown is closed", () => {
    const { getByTestId } = render(<LanguageMenu />);
    expect(getByTestId("icon-chevron-down")).toBeOnTheScreen();
  });

  it("should not show the dropdown options by default", () => {
    const { queryByText } = render(<LanguageMenu />);
    expect(queryByText(t("profil.english"))).toBeNull();
  });
});

describe("LanguageMenu - dropdown", () => {
  it("should open the dropdown when pressing the button", () => {
    const { getByText, queryByText } = render(<LanguageMenu />);
    fireEvent.press(getByText(t("profil.french")));
    expect(queryByText(t("profil.english"))).toBeOnTheScreen();
  });

  it("should display chevron-up icon when dropdown is open", () => {
    const { getByText, getByTestId } = render(<LanguageMenu />);
    fireEvent.press(getByText(t("profil.french")));
    expect(getByTestId("icon-chevron-up")).toBeOnTheScreen();
  });

  it("should close the dropdown after selecting a language", () => {
    const { getByText, queryByText } = render(<LanguageMenu />);
    fireEvent.press(getByText(t("profil.french")));
    fireEvent.press(getByText(t("profil.english")));
    expect(queryByText(t("profil.english"))).toBeNull();
  });
});

describe("LanguageMenu - language selection", () => {
  it("should call changeLanguage with 'en' when selecting English", () => {
    const { getByText } = render(<LanguageMenu />);
    fireEvent.press(getByText(t("profil.french")));
    fireEvent.press(getByText(t("profil.english")));
    expect(mockChangeLanguage).toHaveBeenCalledWith("en");
  });

  it("should call changeLanguage with 'fr' when selecting Français", () => {
    (useLanguage as jest.Mock).mockReturnValue({
      currentLanguage: "en",
      changeLanguage: mockChangeLanguage,
    });
    const { getByText, getAllByText } = render(<LanguageMenu />);
    fireEvent.press(getByText(t("profil.english")));
    fireEvent.press(getAllByText(t("profil.french"))[0]);
    expect(mockChangeLanguage).toHaveBeenCalledWith("fr");
  });
});
