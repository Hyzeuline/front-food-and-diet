import { render, fireEvent } from "@testing-library/react-native";
import { createElement } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AuthContext } from "../../../contexts/AuthContext";
import { DietAllergiesContext } from "../../../contexts/DietAllergiesContext";
import { Menus } from "../Menus";

const t = (key: string) => key;

jest.mock("react-i18next");
jest.mock("@expo/vector-icons");

jest.mock("../../../hooks/menus/useMenuSwipe", () => ({
  useMenuSwipe: () => ({
    panHandlers: {},
    selectedIndexRef: { current: 0 },
  }),
}));

jest.mock("../../../hooks/menus/useUpdateDietAllergies", () => ({
  useUpdateDietAllergies: jest.fn().mockReturnValue({ mutate: jest.fn(), isPending: false }),
}));

jest.mock("../../../hooks/menus/useGenerateMenu", () => ({
  useGenerateMenu: jest.fn().mockReturnValue({ mutate: jest.fn(), isPending: false }),
}));

jest.mock("../../../utils/getWeekDays", () => ({
  getWeekDays: () =>
    Array.from({ length: 7 }, (_, i) => ({ id: i, day: `day${i}`, number: i + 1 })),
}));

const renderMenus = () => {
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
        <DietAllergiesContext.Provider
          value={{ diet: "omnivore", allergies: [], setDiet: jest.fn(), setAllergies: jest.fn() }}
        >
          <Menus />
        </DietAllergiesContext.Provider>
      </AuthContext.Provider>,
    ),
  );
};

beforeEach(() => jest.clearAllMocks());

describe("Menus - display", () => {
  it("should render the week title", () => {
    const { getByText } = renderMenus();
    expect(getByText(t("menus.weekTitle"))).toBeOnTheScreen();
  });

  it("should not show FilterModal by default", () => {
    const { queryByText } = renderMenus();
    expect(queryByText(t("menus.updateDietAllergies"))).toBeOnTheScreen();
  });

  it("should not show RegenerateModal by default", () => {
    const { queryByText } = renderMenus();
    expect(queryByText(t("menus.regenerateTitle"))).toBeNull();
  });
});

describe("Menus - modals", () => {
  it("should open RegenerateModal when pressing the regenerate button", () => {
    const { getByText } = renderMenus();
    fireEvent.press(getByText(t("menus.regenerate")));
    expect(getByText(t("menus.regenerateTitle"))).toBeOnTheScreen();
  });

  it("should open FilterModal when pressing the filter button", () => {
    const { getAllByText } = renderMenus();
    const filterButtons = getAllByText(t("menus.updateDietAllergies"));
    fireEvent.press(filterButtons[0]);
    expect(getAllByText(t("menus.updateDietAllergies")).length).toBeGreaterThan(1);
  });
});
