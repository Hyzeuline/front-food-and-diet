import React from "react";
import { render, fireEvent, waitFor } from "@testing-library/react-native";
import { router } from "expo-router";
import { ResetPassword } from "../ResetPassword";
import { useResetPassword } from "../../../hooks/auth/useResetPassword";
import { useSnackBarAuth } from "../../../hooks/auth/useSnackBarAuth";

const t = (key: string) => key;

const mockMutate = jest.fn();
const mockShowResetSuccess = jest.fn();
const mockShowResetError = jest.fn();

jest.mock("../../../hooks/auth/useResetPassword", () => ({
  useResetPassword: jest.fn(),
}));

jest.mock("../../../hooks/auth/useSnackBarAuth", () => ({
  useSnackBarAuth: jest.fn(),
}));

jest.mock("expo-router", () => ({
  router: { navigate: jest.fn() },
  useLocalSearchParams: jest.fn().mockReturnValue({ token: "test-token" }),
}));

jest.mock("react-i18next", () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}));

jest.mock("@expo/vector-icons", () => {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { Text } = require("react-native");
  return {
    Feather: ({ name }: { name: string }) => (
      <Text testID={`icon-${name}`}>{name}</Text>
    ),
  };
});

jest.mock("lottie-react-native", () => {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { View } = require("react-native");
  return ({ testID }: { testID?: string }) => <View testID={testID ?? "lottie"} />;
});

const renderForm = (overrides = {}) => {
  (useResetPassword as jest.Mock).mockReturnValue({
    mutate: mockMutate,
    isPending: false,
    ...overrides,
  });
  (useSnackBarAuth as jest.Mock).mockReturnValue({
    showResetSuccess: mockShowResetSuccess,
    showResetError: mockShowResetError,
  });
  return render(<ResetPassword />);
};

const fillForm = (
  getByPlaceholderText: ReturnType<typeof render>["getByPlaceholderText"],
  password = "validPassword123",
) => {
  fireEvent.changeText(
    getByPlaceholderText(t("authentification.password")),
    password,
  );
  fireEvent.changeText(
    getByPlaceholderText(t("authentification.confirmPassword")),
    password,
  );
};

beforeEach(() => {
  jest.clearAllMocks();
});

describe("ResetPassword - display", () => {
  it("should display title, inputs and submit button", () => {
    const { getByText, getByPlaceholderText } = renderForm();
    expect(getByText(t("authentification.resetPassword"))).toBeOnTheScreen();
    expect(getByPlaceholderText(t("authentification.password"))).toBeOnTheScreen();
    expect(getByPlaceholderText(t("authentification.confirmPassword"))).toBeOnTheScreen();
    expect(getByText(t("authentification.forgotAction"))).toBeOnTheScreen();
  });

  it("should show loader when isPending", () => {
    const { getByTestId } = renderForm({ isPending: true });
    expect(getByTestId("lottie")).toBeOnTheScreen();
  });
});

describe("ResetPassword - validation", () => {
  it("should display required error when password is empty", async () => {
    const { getAllByText } = renderForm();
    fireEvent.press(getAllByText(t("authentification.forgotAction"))[0]);
    await waitFor(() => {
      expect(getAllByText(t("authentification.fieldRequired")).length).toBeGreaterThan(0);
    });
  });

  it("should display length error when password is too short", async () => {
    const { getByText, getByPlaceholderText } = renderForm();
    fireEvent.changeText(
      getByPlaceholderText(t("authentification.password")),
      "short",
    );
    fireEvent.press(getByText(t("authentification.forgotAction")));
    await waitFor(() => {
      expect(getByText(t("authentification.lengthPassword"))).toBeOnTheScreen();
    });
  });

  it("should display mismatch error when passwords are different", async () => {
    const { getByText, getByPlaceholderText } = renderForm();
    fireEvent.changeText(
      getByPlaceholderText(t("authentification.password")),
      "validPassword123",
    );
    fireEvent.changeText(
      getByPlaceholderText(t("authentification.confirmPassword")),
      "differentPassword123",
    );
    fireEvent.press(getByText(t("authentification.forgotAction")));
    await waitFor(() => {
      expect(getByText(t("authentification.passwordMismatch"))).toBeOnTheScreen();
    });
  });
});

describe("ResetPassword - toggle password visibility", () => {
  it("should toggle password visibility when pressing the eye icon", () => {
    const { getByPlaceholderText, getAllByTestId } = renderForm();
    const input = getByPlaceholderText(t("authentification.password"));
    expect(input.props.secureTextEntry).toBe(true);
    fireEvent.press(getAllByTestId("icon-eye")[0]);
    expect(input.props.secureTextEntry).toBe(false);
  });

  it("should toggle confirm password visibility when pressing the eye icon", () => {
    const { getByPlaceholderText, getAllByTestId } = renderForm();
    const input = getByPlaceholderText(t("authentification.confirmPassword"));
    expect(input.props.secureTextEntry).toBe(true);
    fireEvent.press(getAllByTestId("icon-eye")[1]);
    expect(input.props.secureTextEntry).toBe(false);
  });
});

describe("ResetPassword - submit", () => {
  it("should call mutate with password and token from params", async () => {
    const { getByText, getByPlaceholderText } = renderForm();
    fillForm(getByPlaceholderText);
    fireEvent.press(getByText(t("authentification.forgotAction")));
    await waitFor(() => {
      expect(mockMutate).toHaveBeenCalledWith(
        { newPassword: "validPassword123", token: "test-token" },
        expect.objectContaining({
          onSuccess: expect.any(Function),
          onError: expect.any(Function),
        }),
      );
    });
  });

  it("should call showResetSuccess and navigate to login on success", async () => {
    mockMutate.mockImplementation(
      (_data: unknown, options: { onSuccess: () => void }) => {
        options.onSuccess();
      },
    );
    const { getByText, getByPlaceholderText } = renderForm();
    fillForm(getByPlaceholderText);
    fireEvent.press(getByText(t("authentification.forgotAction")));
    await waitFor(() => {
      expect(mockShowResetSuccess).toHaveBeenCalled();
      expect(router.navigate).toHaveBeenCalledWith("/auth/login");
    });
  });

  it("should call showResetError with message on error", async () => {
    mockMutate.mockImplementation(
      (_data: unknown, options: { onError: (e: { message: string }) => void }) => {
        options.onError({ message: "authentification.errorResetPassword" });
      },
    );
    const { getByText, getByPlaceholderText } = renderForm();
    fillForm(getByPlaceholderText);
    fireEvent.press(getByText(t("authentification.forgotAction")));
    await waitFor(() => {
      expect(mockShowResetError).toHaveBeenCalledWith(
        "authentification.errorResetPassword",
      );
    });
  });
});
