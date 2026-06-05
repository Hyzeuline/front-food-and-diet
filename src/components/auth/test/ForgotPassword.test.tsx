import React from "react";
import { render, fireEvent, waitFor } from "@testing-library/react-native";
import { router } from "expo-router";
import { ForgotPassword } from "../ForgotPassword";
import { useForgotPassword } from "../../../hooks/auth/useForgotPassword";
import { useSnackBarAuth } from "../../../hooks/auth/useSnackBarAuth";

const t = (key: string) => key;

const mockMutate = jest.fn();
const mockShowEmailSuccess = jest.fn();
const mockShowEmailError = jest.fn();

jest.mock("../../../hooks/auth/useForgotPassword", () => ({
  useForgotPassword: jest.fn(),
}));

jest.mock("../../../hooks/auth/useSnackBarAuth", () => ({
  useSnackBarAuth: jest.fn(),
}));

jest.mock("expo-router", () => ({
  router: { navigate: jest.fn() },
}));

jest.mock("react-i18next", () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}));

jest.mock("lottie-react-native", () => {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { View } = require("react-native");
  return ({ testID }: { testID?: string }) => <View testID={testID ?? "lottie"} />;
});

const renderForm = (overrides = {}) => {
  (useForgotPassword as jest.Mock).mockReturnValue({
    mutate: mockMutate,
    isPending: false,
    ...overrides,
  });
  (useSnackBarAuth as jest.Mock).mockReturnValue({
    showEmailSuccess: mockShowEmailSuccess,
    showEmailError: mockShowEmailError,
  });
  return render(<ForgotPassword />);
};

beforeEach(() => {
  jest.clearAllMocks();
});

describe("ForgotPassword - display", () => {
  it("should display the title, email input and submit button", () => {
    const { getByText, getByPlaceholderText } = renderForm();
    expect(getByText(t("authentification.resetPassword"))).toBeOnTheScreen();
    expect(getByPlaceholderText(t("authentification.email"))).toBeOnTheScreen();
    expect(getByText(t("authentification.forgotAction"))).toBeOnTheScreen();
  });

  it("should show loader when isPending", () => {
    const { getByTestId } = renderForm({ isPending: true });
    expect(getByTestId("lottie")).toBeOnTheScreen();
  });
});

describe("ForgotPassword - validation", () => {
  it("should display required error when email is empty", async () => {
    const { getByText } = renderForm();
    fireEvent.press(getByText(t("authentification.forgotAction")));
    await waitFor(() => {
      expect(getByText(t("authentification.fieldRequired"))).toBeOnTheScreen();
    });
  });

  it("should display invalid email error when format is wrong", async () => {
    const { getByText, getByPlaceholderText } = renderForm();
    fireEvent.changeText(
      getByPlaceholderText(t("authentification.email")),
      "not-an-email",
    );
    fireEvent.press(getByText(t("authentification.forgotAction")));
    await waitFor(() => {
      expect(getByText(t("authentification.invalidEmail"))).toBeOnTheScreen();
    });
  });
});

describe("ForgotPassword - submit", () => {
  it("should call mutate with the correct email", async () => {
    const { getByText, getByPlaceholderText } = renderForm();
    fireEvent.changeText(
      getByPlaceholderText(t("authentification.email")),
      "test@test.com",
    );
    fireEvent.press(getByText(t("authentification.forgotAction")));
    await waitFor(() => {
      expect(mockMutate).toHaveBeenCalledWith(
        { email: "test@test.com" },
        expect.objectContaining({
          onSuccess: expect.any(Function),
          onError: expect.any(Function),
        }),
      );
    });
  });

  it("should call showEmailSuccess and navigate to login on success", async () => {
    mockMutate.mockImplementation(
      (_data: unknown, options: { onSuccess: () => void }) => {
        options.onSuccess();
      },
    );
    const { getByText, getByPlaceholderText } = renderForm();
    fireEvent.changeText(
      getByPlaceholderText(t("authentification.email")),
      "test@test.com",
    );
    fireEvent.press(getByText(t("authentification.forgotAction")));
    await waitFor(() => {
      expect(mockShowEmailSuccess).toHaveBeenCalled();
      expect(router.navigate).toHaveBeenCalledWith("/auth/login");
    });
  });

  it("should call showEmailError with message on error", async () => {
    mockMutate.mockImplementation(
      (_data: unknown, options: { onError: (e: { message: string }) => void }) => {
        options.onError({ message: "authentification.emailNotSend" });
      },
    );
    const { getByText, getByPlaceholderText } = renderForm();
    fireEvent.changeText(
      getByPlaceholderText(t("authentification.email")),
      "test@test.com",
    );
    fireEvent.press(getByText(t("authentification.forgotAction")));
    await waitFor(() => {
      expect(mockShowEmailError).toHaveBeenCalledWith(
        "authentification.emailNotSend",
      );
    });
  });
});
