import type { ReactElement } from "react";
import { render, fireEvent, waitFor } from "@testing-library/react-native";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { router } from "expo-router";
import * as SecureStore from "expo-secure-store";
import { LoginForm } from "../LoginForm";
import { SignUpForm } from "../SignUpForm";
import AuthContextProvider from "../../../contexts/providers/AuthContextProvider";
import { api } from "../../../../lib/axios";
import { CURRENT_CGU_VERSION } from "../../../../constants/legal";

jest.mock("../../../../lib/axios", () => ({
  api: { post: jest.fn() },
}));

jest.mock("expo-router", () => ({
  router: { navigate: jest.fn() },
  useRouter: () => ({ navigate: jest.fn() }),
}));

jest.mock("@expo/vector-icons");

jest.mock("expo-secure-store", () => ({
  getItemAsync: jest.fn().mockResolvedValue(null),
  setItemAsync: jest.fn().mockResolvedValue(undefined),
  deleteItemAsync: jest.fn().mockResolvedValue(undefined),
}));

jest.mock("jwt-decode", () => ({
  jwtDecode: () => ({
    id: "user-1",
    username: "testuser",
    email: "test@test.com",
  }),
}));

const renderWithProviders = (ui: ReactElement) => {
  const queryClient = new QueryClient({
    defaultOptions: { mutations: { retry: false }, queries: { retry: false } },
  });
  return render(
    <QueryClientProvider client={queryClient}>
      <AuthContextProvider>{ui}</AuthContextProvider>
    </QueryClientProvider>,
  );
};

const fillLogin = (getByTestId: ReturnType<typeof render>["getByTestId"]) => {
  fireEvent.changeText(getByTestId("email-input"), "test@test.com");
  fireEvent.changeText(getByTestId("password-input"), "password123456");
};

beforeEach(() => jest.clearAllMocks());

describe("Auth integration - login & reconsent", () => {
  it("shows the reconsent modal and records a new consent when the CGU is outdated", async () => {
    (api.post as jest.Mock).mockImplementation((url: string) => {
      if (url === "/users/login") {
        return Promise.resolve({ data: { token: "h.p.s", cguVersion: null } });
      }
      if (url === "/users/user-1/consents") {
        return Promise.resolve({ data: {} });
      }
      return Promise.reject(new Error(`unexpected url ${url}`));
    });

    const { getByText, getByTestId } = renderWithProviders(<LoginForm />);
    fillLogin(getByTestId);
    fireEvent.press(getByText("authentification.login"));

    await waitFor(() =>
      expect(getByText("legal.reconsent.accept")).toBeOnTheScreen(),
    );
    expect(router.navigate).not.toHaveBeenCalledWith("/home");

    fireEvent.press(getByTestId("reconsent-terms"));
    fireEvent.press(getByTestId("reconsent-health"));
    fireEvent.press(getByText("legal.reconsent.accept"));

    await waitFor(() => {
      expect(api.post).toHaveBeenCalledWith("/users/user-1/consents", {
        cguVersion: CURRENT_CGU_VERSION,
        consentHealthData: true,
      });
      expect(router.navigate).toHaveBeenCalledWith("/home");
    });
  });

  it("does not record consent and shows an error when boxes are unchecked", async () => {
    (api.post as jest.Mock).mockResolvedValue({
      data: { token: "h.p.s", cguVersion: null },
    });

    const { getByText, getByTestId } = renderWithProviders(<LoginForm />);
    fillLogin(getByTestId);
    fireEvent.press(getByText("authentification.login"));

    await waitFor(() =>
      expect(getByText("legal.reconsent.accept")).toBeOnTheScreen(),
    );
    fireEvent.press(getByText("legal.reconsent.accept"));

    await waitFor(() =>
      expect(getByText("legal.reconsent.consentRequired")).toBeOnTheScreen(),
    );
    expect(api.post).not.toHaveBeenCalledWith(
      "/users/user-1/consents",
      expect.anything(),
    );
    expect(router.navigate).not.toHaveBeenCalledWith("/home");
  });

  it("signs the user out when reconsent is refused", async () => {
    (api.post as jest.Mock).mockResolvedValue({
      data: { token: "h.p.s", cguVersion: null },
    });

    const { getByText, getByTestId } = renderWithProviders(<LoginForm />);
    fillLogin(getByTestId);
    fireEvent.press(getByText("authentification.login"));

    await waitFor(() =>
      expect(getByText("legal.reconsent.refuse")).toBeOnTheScreen(),
    );
    fireEvent.press(getByText("legal.reconsent.refuse"));

    await waitFor(() => expect(SecureStore.deleteItemAsync).toHaveBeenCalled());
    expect(router.navigate).not.toHaveBeenCalledWith("/home");
  });

  it("navigates straight to home when the accepted CGU is up to date", async () => {
    (api.post as jest.Mock).mockResolvedValue({
      data: { token: "h.p.s", cguVersion: CURRENT_CGU_VERSION },
    });

    const { getByText, getByTestId, queryByText } = renderWithProviders(
      <LoginForm />,
    );
    fillLogin(getByTestId);
    fireEvent.press(getByText("authentification.login"));

    await waitFor(() =>
      expect(router.navigate).toHaveBeenCalledWith("/home"),
    );
    expect(queryByText("legal.reconsent.accept")).toBeNull();
  });
});

describe("Auth integration - sign up", () => {
  it("submits sign up with the current CGU version and consent, then logs in and redirects to home", async () => {
    (api.post as jest.Mock).mockResolvedValue({ data: { token: "h.p.s" } });

    const { getByText, getByTestId } = renderWithProviders(<SignUpForm />);
    fireEvent.changeText(getByTestId("username-input"), "testuser");
    fireEvent.changeText(getByTestId("email-input"), "test@test.com");
    fireEvent.changeText(getByTestId("password-input"), "password123456");
    fireEvent.changeText(
      getByTestId("confirmpassword-input"),
      "password123456",
    );
    fireEvent.press(getByTestId("accept-terms"));
    fireEvent.press(getByTestId("accept-health"));
    fireEvent.press(getByText("authentification.signup"));

    await waitFor(() => {
      expect(api.post).toHaveBeenCalledWith("/users/signup", {
        email: "test@test.com",
        username: "testuser",
        password: "password123456",
        cguVersion: CURRENT_CGU_VERSION,
        consentHealthData: true,
      });
      expect(SecureStore.setItemAsync).toHaveBeenCalled();
      expect(router.navigate).toHaveBeenCalledWith("/home");
    });
  });
});
