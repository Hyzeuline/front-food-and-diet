import type { ReactNode } from "react";
import { render, fireEvent, waitFor } from "@testing-library/react-native";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { router } from "expo-router";

import { beforeEach, describe, expect, it } from "@jest/globals";
import { SignUpForm } from "../SignUpForm";
import { useSignUp } from "../../../hooks/auth/useSignUp";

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
  getByPlaceholderText: ReturnType<typeof render>["getByPlaceholderText"],
) => {
  fireEvent.changeText(
    getByPlaceholderText(t("authentification.username")),
    "testuser",
  );
  fireEvent.changeText(
    getByPlaceholderText(t("authentification.email")),
    "test@test.com",
  );
  fireEvent.changeText(
    getByPlaceholderText(t("authentification.password")),
    "password123456",
  );
  fireEvent.changeText(
    getByPlaceholderText(t("authentification.confirmPassword")),
    "password123456",
  );
};

beforeEach(() => {
  jest.clearAllMocks();
});

describe("SignUpForm - display elements", () => {
  it("should display all elements of the form", () => {
    const { getByText, getByPlaceholderText } = renderForm();
    expect(getByText(t("authentification.welcome"))).toBeOnTheScreen();
    expect(
      getByPlaceholderText(t("authentification.username")),
    ).toBeOnTheScreen();
    expect(getByPlaceholderText(t("authentification.email"))).toBeOnTheScreen();
    expect(
      getByPlaceholderText(t("authentification.password")),
    ).toBeOnTheScreen();
    expect(
      getByPlaceholderText(t("authentification.confirmPassword")),
    ).toBeOnTheScreen();
    expect(getByText(t("authentification.signup"))).toBeOnTheScreen();
    expect(getByText(t("authentification.redirectSignin"))).toBeOnTheScreen();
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
    const { getByText, getByPlaceholderText } = renderForm();
    fireEvent.changeText(
      getByPlaceholderText(t("authentification.email")),
      "test.com",
    );
    fireEvent.press(getByText(t("authentification.signup")));
    await waitFor(() => {
      expect(getByText(t("authentification.invalidEmail"))).toBeOnTheScreen();
    });
  });

  it("should display mismatch error when passwords don't match", async () => {
    const { getByText, getByPlaceholderText } = renderForm();
    fireEvent.changeText(
      getByPlaceholderText(t("authentification.username")),
      "testuser",
    );
    fireEvent.changeText(
      getByPlaceholderText(t("authentification.email")),
      "test@test.com",
    );
    fireEvent.changeText(
      getByPlaceholderText(t("authentification.password")),
      "password123456",
    );
    fireEvent.changeText(
      getByPlaceholderText(t("authentification.confirmPassword")),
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
    const { getByText, getAllByText, getByPlaceholderText } = renderForm();
    fireEvent.changeText(
      getByPlaceholderText(t("authentification.username")),
      "testuser",
    );
    fireEvent.changeText(
      getByPlaceholderText(t("authentification.email")),
      "test@test.com",
    );
    fireEvent.changeText(
      getByPlaceholderText(t("authentification.password")),
      "short",
    );
    fireEvent.changeText(
      getByPlaceholderText(t("authentification.confirmPassword")),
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
    const { getByPlaceholderText, getAllByTestId } = renderForm();
    const input = getByPlaceholderText(t("authentification.password"));

    expect(input.props.secureTextEntry).toBe(true);
    fireEvent.press(getAllByTestId("icon-eye")[0]);
    expect(input.props.secureTextEntry).toBe(false);
  });

  it("should hide and show confirmPassword when pressing eye icon", () => {
    const { getByPlaceholderText, getAllByTestId } = renderForm();
    const input = getByPlaceholderText(t("authentification.confirmPassword"));

    expect(input.props.secureTextEntry).toBe(true);
    fireEvent.press(getAllByTestId("icon-eye")[1]);
    expect(input.props.secureTextEntry).toBe(false);
  });
});

describe("SignUpForm - submitting form", () => {
  it("should call mutate with data when form is valid", async () => {
    const { getByText, getByPlaceholderText } = renderForm();
    fillForm(getByPlaceholderText);
    fireEvent.press(getByText(t("authentification.signup")));
    await waitFor(() => {
      expect(mockMutate).toHaveBeenCalledWith(
        {
          email: "test@test.com",
          username: "testuser",
          password: "password123456",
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
  it("should navigate to /auth/login after signup success", async () => {
    mockMutate.mockImplementation((_data: unknown, options: unknown) => {
      const { onSuccess } = options as { onSuccess?: () => void };
      onSuccess?.();
    });
    const { getByText, getByPlaceholderText } = renderForm();
    fillForm(getByPlaceholderText);
    fireEvent.press(getByText("authentification.signup"));
    await waitFor(() => {
      expect(router.navigate).toHaveBeenCalledWith("/auth/login");
    });
  });

  it("should navigate to /auth/login when press button login", () => {
    const { getByText } = renderForm();
    fireEvent.press(getByText(t("authentification.redirectSignin")));
    expect(router.navigate).toHaveBeenCalledWith("/auth/login");
  });
});
