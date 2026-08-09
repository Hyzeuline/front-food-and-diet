import type { ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useLogin } from "../../../hooks/auth/useLogin";
import { LoginForm } from "../LoginForm";
import { fireEvent, render, waitFor } from "@testing-library/react-native";
import { router } from "expo-router";
import { CURRENT_CGU_VERSION } from "../../../../constants/legal";

const t = (key: string) => key;

const mockMutate = jest.fn();

jest.mock("../../../hooks/auth/useLogin", () => ({
  useLogin: jest.fn(),
}));

jest.mock("expo-router", () => ({
  router: { navigate: jest.fn() },
  useRouter: () => ({ navigate: jest.fn() }),
}));

jest.mock("@expo/vector-icons");

const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: { mutations: { retry: false } },
  });
  return ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
};

const renderForm = (overrides = {}) => {
  (useLogin as jest.Mock).mockReturnValue({
    mutate: mockMutate,
    isPending: false,
    isError: false,
    error: null,
    ...overrides,
  });
  return render(<LoginForm />, { wrapper: createWrapper() });
};

const fillForm = (
  getByTestId: ReturnType<typeof render>["getByTestId"],
) => {
  fireEvent.changeText(
    getByTestId("email-input"),
    "test@test.com",
  );
  fireEvent.changeText(
    getByTestId("password-input"),
    "password123456",
  );
};

beforeEach(() => {
  jest.clearAllMocks();
});

describe("LoginForm - display elements", () => {
  it("should display all elements of the login form", () => {
    const { getByText, getByTestId } = renderForm();
    expect(getByText(t("authentification.welcomePrefix"))).toBeOnTheScreen();
    expect(getByTestId("email-input")).toBeOnTheScreen();
    expect(
      getByTestId("password-input"),
    ).toBeOnTheScreen();
    expect(getByText(t("authentification.login"))).toBeOnTheScreen();
    expect(getByText(t("authentification.comeHere"))).toBeOnTheScreen();
  });
});

describe("LoginForm - fileds validation", () => {
  it("should display 2 required errors when submitting empty form", async () => {
    const { getByText, getAllByText } = renderForm();
    fireEvent.press(getByText(t("authentification.login")));
    await waitFor(() => {
      expect(getAllByText(t("authentification.fieldRequired"))).toHaveLength(2);
    });
  });
  it("should display invalid error when format email", async () => {
    const { getByText, getByTestId } = renderForm();
    fireEvent.changeText(
      getByTestId("email-input"),
      "test.com",
    );
    fireEvent.press(getByText(t("authentification.login")));
    await waitFor(() => {
      expect(getByText(t("authentification.invalidEmail"))).toBeOnTheScreen();
    });
  });
});

describe("LoginForm - toggle password", () => {
  it("should hide and show password when pressing eye icon", () => {
    const { getByTestId } = renderForm();
    const input = getByTestId("password-input");

    expect(input.props.secureTextEntry).toBe(true);
    fireEvent.press(getByTestId("icon-eye"));
    expect(input.props.secureTextEntry).toBe(false);
  });
});

describe("LoginForm - submitting form", () => {
  it("should call mutate with data when form is valid", async () => {
    const { getByText, getByTestId } = renderForm();
    fillForm(getByTestId);
    fireEvent.press(getByText(t("authentification.login")));
    await waitFor(() => {
      expect(mockMutate).toHaveBeenCalledWith(
        {
          email: "test@test.com",
          password: "password123456",
        },
        expect.objectContaining({ onSuccess: expect.any(Function) }),
      );
    });
  });

  it("shouldn't call mutate  when form is invalid", async () => {
    const { getByText } = renderForm();
    fireEvent.press(getByText("authentification.login"));
    await waitFor(() => {
      expect(mockMutate).not.toHaveBeenCalled();
    });
  });

  it("should display error when API failed", () => {
    const { getByText } = renderForm({
      isError: true,
      error: { message: "authentification.impossibleToLogin" },
    });
    expect(getByText("authentification.impossibleToLogin")).toBeOnTheScreen();
  });
});

describe("LoginForm - navigate", () => {
  it("should navigate to /home after login success when consent is up to date", async () => {
    mockMutate.mockImplementation((_data: unknown, options: unknown) => {
      const { onSuccess } = options as {
        onSuccess?: (data: {
          token: string;
          username: string;
          cguVersion: string | null;
        }) => void;
      };
      onSuccess?.({
        token: "fake-token",
        username: "testuser",
        cguVersion: CURRENT_CGU_VERSION,
      });
    });
    const { getByText, getByTestId } = renderForm();
    fillForm(getByTestId);
    fireEvent.press(getByText("authentification.login"));
    await waitFor(() => {
      expect(router.navigate).toHaveBeenCalledWith("/home");
    });
  });

  it("should not navigate to /home when consent version is outdated", async () => {
    mockMutate.mockImplementation((_data: unknown, options: unknown) => {
      const { onSuccess } = options as {
        onSuccess?: (data: {
          token: string;
          username: string;
          cguVersion: string | null;
        }) => void;
      };
      onSuccess?.({
        token: "fake-token",
        username: "testuser",
        cguVersion: null,
      });
    });
    const { getByText, getByTestId } = renderForm();
    fillForm(getByTestId);
    fireEvent.press(getByText("authentification.login"));
    await waitFor(() => {
      expect(getByText(t("legal.reconsent.accept"))).toBeOnTheScreen();
    });
    expect(router.navigate).not.toHaveBeenCalledWith("/home");
  });

  it("should navigate to /auth/signup when press button signup", () => {
    const { getByText } = renderForm();
    fireEvent.press(getByText(t("authentification.comeHere")));
    expect(router.navigate).toHaveBeenCalledWith("/auth/signup");
  });
});
