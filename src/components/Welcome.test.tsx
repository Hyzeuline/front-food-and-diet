import React from "react";
import { render, fireEvent } from "@testing-library/react-native";
import { Welcome } from "./Welcome";
import { AuthContext, TAuthContext } from "../contexts/AuthContext";
import { router } from "expo-router";

const t = (key: string) => key;

jest.mock("expo-router", () => ({
  router: { navigate: jest.fn() },
  Redirect: () => null,
}));
jest.mock("react-i18next");
jest.mock("@expo/vector-icons");

const defaultContext: TAuthContext = {
  isAuthenticated: false,
  isLoading: false,
  user: null,
  login: jest.fn(),
  logout: jest.fn(),
  updateUser: jest.fn(),
};

const renderWelcome = (overrides: Partial<TAuthContext> = {}) =>
  render(
    <AuthContext.Provider value={{ ...defaultContext, ...overrides }}>
      <Welcome />
    </AuthContext.Provider>,
  );

beforeEach(() => jest.clearAllMocks());

describe("Welcome - not authenticated", () => {
  it("should display the app name", () => {
    const { getByText } = renderWelcome();
    expect(getByText(t("authentification.appName"))).toBeOnTheScreen();
  });

  it("should display signup and login buttons", () => {
    const { getByText } = renderWelcome();
    expect(getByText(t("authentification.signup"))).toBeOnTheScreen();
    expect(getByText(t("authentification.login"))).toBeOnTheScreen();
  });

  it("should navigate to /auth/signup when pressing signup", () => {
    const { getByText } = renderWelcome();
    fireEvent.press(getByText(t("authentification.signup")));
    expect(router.navigate).toHaveBeenCalledWith("/auth/signup");
  });

  it("should navigate to /auth/login when pressing login", () => {
    const { getByText } = renderWelcome();
    fireEvent.press(getByText(t("authentification.login")));
    expect(router.navigate).toHaveBeenCalledWith("/auth/login");
  });
});

describe("Welcome - authenticated", () => {
  it("should not show welcome content when authenticated", () => {
    const { queryByText } = renderWelcome({ isAuthenticated: true });
    expect(queryByText(t("authentification.appName"))).toBeNull();
  });
});

describe("Welcome - loading", () => {
  it("should render nothing while loading", () => {
    const { toJSON } = renderWelcome({ isLoading: true });
    expect(toJSON()).toBeNull();
  });
});
