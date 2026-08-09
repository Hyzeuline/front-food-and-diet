import type { ReactNode } from "react";
import { render, fireEvent, waitFor } from "@testing-library/react-native";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { router } from "expo-router";

import { beforeEach, describe, expect, it } from "@jest/globals";
import { SignUpForm } from "../SignUpForm";
import { useSignUp } from "../../../hooks/auth/useSignUp";
import { CURRENT_CGU_VERSION } from "../../../../constants/legal";

const t = (key: string) => key;

const mockMutate = jest.fn();

jest.mock("../../../hooks/auth/useSignUp", () => ({
  useSignUp: jest.fn(),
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
  (useSignUp as jest.Mock).mockReturnValue({
    mutate: mockMutate,
    isPending: false,
    isError: false,
    error: null,
    ...overrides,
  });
  return render(<SignUpForm />, { wrapper: createWrapper() });
};

//simulation d'un user qui rempli le formulaire fireEvent outil qui similue interactions utilisateurs
const fillForm = (
  getByTestId: ReturnType<typeof render>["getByTestId"],
) => {
  fireEvent.changeText(
    getByTestId("username-input"),
    "testuser",
  );
  fireEvent.changeText(
    getByTestId("email-input"),
    "test@test.com",
  );
  fireEvent.changeText(
    getByTestId("password-input"),
    "password123456",
  );
  fireEvent.changeText(
    getByTestId("confirmpassword-input"),
    "password123456",
  );
  fireEvent.press(getByTestId("accept-terms"));
  fireEvent.press(getByTestId("accept-health"));
};

beforeEach(() => {
  jest.clearAllMocks();
});

describe("SignUpForm - display elements", () => {
  it("should display all elements of the form", () => {
    const { getByText, getByTestId } = renderForm();
    expect(getByText(t("authentification.welcomePrefix"))).toBeOnTheScreen();
    expect(
      getByTestId("username-input"),
    ).toBeOnTheScreen();
    expect(getByTestId("email-input")).toBeOnTheScreen();
    expect(
      getByTestId("password-input"),
    ).toBeOnTheScreen();
    expect(
      getByTestId("confirmpassword-input"),
    ).toBeOnTheScreen();
    expect(getByText(t("authentification.signup"))).toBeOnTheScreen();
    expect(getByText(t("authentification.comeHere"))).toBeOnTheScreen();
  });
});

describe("SignUpForm - fileds validation", () => {
  it("should display 4 required errors when submitting empty form", async () => {
    const { getByText, getAllByText } = renderForm();
    fireEvent.press(getByText(t("authentification.signup")));
    await waitFor(() => {
      expect(getAllByText(t("authentification.fieldRequired"))).toHaveLength(4);
    });
  });

  it("should display invalid error when format email", async () => {
    const { getByText, getByTestId } = renderForm();
    fireEvent.changeText(
      getByTestId("email-input"),
      "test.com",
    );
    fireEvent.press(getByText(t("authentification.signup")));
    await waitFor(() => {
      expect(getByText(t("authentification.invalidEmail"))).toBeOnTheScreen();
    });
  });

  it("should display mismatch error when passwords don't match", async () => {
    const { getByText, getByTestId } = renderForm();
    fireEvent.changeText(
      getByTestId("username-input"),
      "testuser",
    );
    fireEvent.changeText(
      getByTestId("email-input"),
      "test@test.com",
    );
    fireEvent.changeText(
      getByTestId("password-input"),
      "password123456",
    );
    fireEvent.changeText(
      getByTestId("confirmpassword-input"),
      "differentpass",
    );
    fireEvent.press(getByText(t("authentification.signup")));
    await waitFor(() => {
      expect(
        getByText(t("authentification.passwordMismatch")),
      ).toBeOnTheScreen();
    });
  });

  it("should display length error when password is shorter than 12 characters", async () => {
    const { getByText, getAllByText, getByTestId } = renderForm();
    fireEvent.changeText(
      getByTestId("username-input"),
      "testuser",
    );
    fireEvent.changeText(
      getByTestId("email-input"),
      "test@test.com",
    );
    fireEvent.changeText(
      getByTestId("password-input"),
      "short",
    );
    fireEvent.changeText(
      getByTestId("confirmpassword-input"),
      "short",
    );
    fireEvent.press(getByText(t("authentification.signup")));
    await waitFor(() => {
      expect(
        getAllByText(t("authentification.lengthPassword"))[0],
      ).toBeOnTheScreen();
    });
  });
});


describe("SignUpForm - toggle password", () => {
  it("should hide and show password when pressing eye icon", () => {
    const { getByTestId, getAllByTestId } = renderForm();
    const input = getByTestId("password-input");

    expect(input.props.secureTextEntry).toBe(true);
    fireEvent.press(getAllByTestId("icon-eye")[0]);
    expect(input.props.secureTextEntry).toBe(false);
  });

  it("should hide and show confirmPassword when pressing eye icon", () => {
    const { getByTestId, getAllByTestId } = renderForm();
    const input = getByTestId("confirmpassword-input");

    expect(input.props.secureTextEntry).toBe(true);
    fireEvent.press(getAllByTestId("icon-eye")[1]);
    expect(input.props.secureTextEntry).toBe(false);
  });
});

describe("SignUpForm - submitting form", () => {
  it("should call mutate with data when form is valid", async () => {
    const { getByText, getByTestId } = renderForm();
    fillForm(getByTestId);
    fireEvent.press(getByText(t("authentification.signup")));
    await waitFor(() => {
      expect(mockMutate).toHaveBeenCalledWith(
        {
          email: "test@test.com",
          username: "testuser",
          password: "password123456",
          cguVersion: CURRENT_CGU_VERSION,
          consentHealthData: true,
        },
        expect.objectContaining({ onSuccess: expect.any(Function) }),
      );
    });
  });

  it("shouldn't call mutate  when form is invalid", async () => {
    const { getByText } = renderForm();
    fireEvent.press(getByText("authentification.signup"));
    await waitFor(() => {
      expect(mockMutate).not.toHaveBeenCalled();
    });
  });

  it("should display error when API failed", () => {
    const { getByText } = renderForm({
      isError: true,
      error: { message: "authentification.impossibleToSignUp" },
    });
    expect(getByText("authentification.impossibleToSignUp")).toBeOnTheScreen();
  });
});

describe("SignUpForm - navigate", () => {
  it("should navigate to /home after signup success", async () => {
    mockMutate.mockImplementation((_data: unknown, options: unknown) => {
      const { onSuccess } = options as {
        onSuccess?: (data: { token: string }) => void;
      };
      onSuccess?.({ token: "fake-token" });
    });
    const { getByText, getByTestId } = renderForm();
    fillForm(getByTestId);
    fireEvent.press(getByText("authentification.signup"));
    await waitFor(() => {
      expect(router.navigate).toHaveBeenCalledWith("/home");
    });
  });

  it("should navigate to /auth/login when press button login", () => {
    const { getByText } = renderForm();
    fireEvent.press(getByText(t("authentification.comeHere")));
    expect(router.navigate).toHaveBeenCalledWith("/auth/login");
  });
});
