import { render, fireEvent } from "@testing-library/react-native";
import { router } from "expo-router";
import { createElement } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AuthContext } from "../../contexts/AuthContext";
import { Home } from "./Home";

const t = (key: string) => key;

const mockLogout = jest.fn();

jest.mock("expo-router", () => ({
  router: { navigate: jest.fn() },
}));

jest.mock("react-i18next");
jest.mock("@expo/vector-icons");

const renderHome = (username = "testuser") => {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    createElement(
      QueryClientProvider,
      { client: queryClient },
      <AuthContext.Provider
        value={{
          isAuthenticated: true,
          isLoading: false,
          user: { username, email: null, id: null },
          login: jest.fn(),
          logout: mockLogout,
          updateUser: jest.fn(),
        }}
      >
        <Home />
      </AuthContext.Provider>,
    ),
  );
};

beforeEach(() => {
  jest.clearAllMocks();
});

describe("Home - display elements", () => {
  it("should display the username in the welcome message", () => {
    const { getByText } = renderHome("Alice");
    expect(getByText(`${t("home.helloUser")} Alice`)).toBeOnTheScreen();
  });

  it("should display the 2 buttons with their labels", () => {
    const { getByText } = renderHome();
    expect(getByText(t("home.menuMachine"))).toBeOnTheScreen();
    expect(getByText(t("home.myFoodDairy"))).toBeOnTheScreen();
  });

  it("should display the profile and logout icons", () => {
    const { getByTestId } = renderHome();
    expect(getByTestId("icon-person-outline")).toBeOnTheScreen();
    expect(getByTestId("icon-logout")).toBeOnTheScreen();
  });

  it("should display the today nutrition card", () => {
    const { getByText } = renderHome();
    expect(getByText(t("home.recordedToday"))).toBeOnTheScreen();
  });

  it("should display the generate week menus card when no menu is cached", () => {
    const { getByText } = renderHome();
    expect(getByText(t("home.generateWeekMenus"))).toBeOnTheScreen();
  });
});

describe("Home - navigation", () => {
  it("should navigate to /menu/filter when pressing menuMachine button and no menu cached", () => {
    const { getByText } = renderHome();
    fireEvent.press(getByText(t("home.menuMachine")));
    expect(router.navigate).toHaveBeenCalledWith("/menu/filter");
  });

  it("should navigate to /(tabs)/diary when pressing myFoodDairy button", () => {
    const { getByText } = renderHome();
    fireEvent.press(getByText(t("home.myFoodDairy")));
    expect(router.navigate).toHaveBeenCalledWith("/(tabs)/diary");
  });

  it("should navigate to /menu/filter when pressing the generate week menus card", () => {
    const { getByText } = renderHome();
    fireEvent.press(getByText(t("home.generateWeekMenus")));
    expect(router.navigate).toHaveBeenCalledWith("/menu/filter");
  });
});

describe("Home - actions", () => {
  it("should call logout when pressing the logout icon", () => {
    const { getByTestId } = renderHome();
    fireEvent.press(getByTestId("icon-logout"));
    expect(mockLogout).toHaveBeenCalled();
  });
});
