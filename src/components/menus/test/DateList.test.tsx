import { render, fireEvent } from "@testing-library/react-native";
import { createElement } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AuthContext } from "../../../contexts/AuthContext";
import { DateList } from "../DateList";

jest.mock("react-i18next", () => ({
  useTranslation: () => ({ t: (k: string) => k, i18n: { language: "fr" } }),
}));

jest.mock("../../../utils/menus/getWeekDays", () => ({
  getWeekDays: () => [
    { id: 0, day: "lun.", number: 1 },
    { id: 1, day: "mar.", number: 2 },
    { id: 2, day: "mer.", number: 3 },
    { id: 3, day: "jeu.", number: 4 },
    { id: 4, day: "ven.", number: 5 },
    { id: 5, day: "sam.", number: 6 },
    { id: 6, day: "dim.", number: 7 },
  ],
}));

const renderDateList = (selectedIndex = 0, onSelect = jest.fn()) => {
  const queryClient = new QueryClient();
  return render(
    createElement(
      QueryClientProvider,
      { client: queryClient },
      <AuthContext.Provider
        value={{
          isAuthenticated: true,
          isLoading: false,
          user: { id: "1", username: "testuser", email: "test@test.com" },
          login: jest.fn(),
          logout: jest.fn(),
          updateUser: jest.fn(),
        }}
      >
        <DateList selectedIndex={selectedIndex} onSelect={onSelect} />
      </AuthContext.Provider>,
    ),
  );
};

beforeEach(() => jest.clearAllMocks());

describe("DateList - display", () => {
  it("should render 7 date items", () => {
    const { getAllByText } = renderDateList();
    const days = ["lun.", "mar.", "mer.", "jeu.", "ven.", "sam.", "dim."];
    days.forEach(day => {
      expect(getAllByText(day).length).toBeGreaterThan(0);
    });
  });
});

describe("DateList - actions", () => {
  it("should call onSelect with the correct index when pressing a date item", () => {
    const onSelect = jest.fn();
    const { getByText } = renderDateList(0, onSelect);
    fireEvent.press(getByText("mer."));
    expect(onSelect).toHaveBeenCalledWith(2);
  });
});
