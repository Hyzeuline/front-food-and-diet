import React from "react";
import { render, fireEvent } from "@testing-library/react-native";
import { router } from "expo-router";
import { AuthContext } from "../../contexts/AuthContext";
import { Home } from "./Home";

const t = (key: string) => key;

const mockLogout = jest.fn();

jest.mock("expo-router", () => ({
  router: { navigate: jest.fn() },
}));

jest.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string, params?: { username?: string }) => {
      if (params?.username) return `${key} ${params.username}`;
      return key;
    },
  }),
}));

jest.mock("@expo/vector-icons", () => {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { Text } = require("react-native");
  return {
    FontAwesome5: ({ name }: { name: string }) => (
      <Text testID={`icon-${name}`}>{name}</Text>
    ),
    MaterialCommunityIcons: ({ name }: { name: string }) => (
      <Text testID={`icon-${name}`}>{name}</Text>
    ),
    Ionicons: ({ name }: { name: string }) => (
      <Text testID={`icon-${name}`}>{name}</Text>
    ),
  };
});

const renderHome = (username = "testuser") =>
  render(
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
  );

beforeEach(() => {
  jest.clearAllMocks();
});

describe("Home - display elements", () => {
  it("should display the username in the welcome message", () => {
    const { getByText } = renderHome("Alice");
    expect(getByText(`${t("home.helloUser")} Alice`)).toBeOnTheScreen();
  });

  it("should display the 3 buttons with their labels", () => {
    const { getByText } = renderHome();
    expect(getByText(t("home.menuMachine"))).toBeOnTheScreen();
    expect(getByText(t("home.myFoodDairy"))).toBeOnTheScreen();
    expect(getByText(t("home.myRecipes"))).toBeOnTheScreen();
  });

  it("should display the profile and logout icons", () => {
    const { getByTestId } = renderHome();
    expect(getByTestId("icon-person-circle-outline")).toBeOnTheScreen();
    expect(getByTestId("icon-logout")).toBeOnTheScreen();
  });
});

describe("Home - navigation", () => {
  it("should navigate to /user/menus when pressing menuMachine button", () => {
    const { getByText } = renderHome();
    fireEvent.press(getByText(t("home.menuMachine")));
    expect(router.navigate).toHaveBeenCalledWith("/user/menus");
  });

  it("should navigate to /user/food-dairy when pressing myFoodDairy button", () => {
    const { getByText } = renderHome();
    fireEvent.press(getByText(t("home.myFoodDairy")));
    expect(router.navigate).toHaveBeenCalledWith("/user/food-dairy");
  });

  it("should navigate to /user/recipes when pressing myRecipes button", () => {
    const { getByText } = renderHome();
    fireEvent.press(getByText(t("home.myRecipes")));
    expect(router.navigate).toHaveBeenCalledWith("/user/recipes");
  });
});

describe("Home - actions", () => {
  it("should call logout when pressing the logout icon and redirect to welcomeScrenne", () => {
    const { getByTestId } = renderHome();
    fireEvent.press(getByTestId("icon-logout"));
    expect(mockLogout).toHaveBeenCalled();
  });
});
