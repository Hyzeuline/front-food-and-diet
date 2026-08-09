import { render, fireEvent, waitFor } from "@testing-library/react-native";
import { createElement } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AuthContext } from "../../../contexts/AuthContext";
import { useUpdate } from "../../../hooks/profil/useUpdateProfil";
import { useDelete } from "../../../hooks/profil/useDeleteAccount";
import { useSnackBarProfil } from "../../../hooks/profil/useSnackBarProfil";
import { Profil } from "../Profil";

const t = (key: string) => key;

const mockMutateUpdate = jest.fn();
const mockMutateDelete = jest.fn();
const mockShowSuccess = jest.fn();
const mockShowUpdateError = jest.fn();
const mockShowDeleteError = jest.fn();
const mockLogout = jest.fn();
const mockUpdateUser = jest.fn();

jest.mock("../../../hooks/profil/useUpdateProfil", () => ({
  useUpdate: jest.fn(),
}));

jest.mock("../../../hooks/profil/useDeleteAccount", () => ({
  useDelete: jest.fn(),
}));

jest.mock("../../../hooks/profil/useSnackBarProfil", () => ({
  useSnackBarProfil: jest.fn(),
}));

jest.mock("expo-router", () => ({
  router: { back: jest.fn(), navigate: jest.fn() },
}));

jest.mock("react-i18next");

jest.mock("../../../hooks/profil/useLanguage", () => ({
  useLanguage: jest.fn().mockReturnValue({
    currentLanguage: "fr",
    changeLanguage: jest.fn(),
  }),
}));

jest.mock("@expo/vector-icons");

const defaultUser = { id: "1", username: "testuser", email: "test@test.com" };

const renderProfil = () => {
  const queryClient = new QueryClient({ defaultOptions: { mutations: { retry: false } } });
  return render(
    createElement(
      QueryClientProvider,
      { client: queryClient },
      <AuthContext.Provider
        value={{
          isAuthenticated: true,
          isLoading: false,
          user: defaultUser,
          login: jest.fn(),
          logout: mockLogout,
          updateUser: mockUpdateUser,
        }}
      >
        <Profil />
      </AuthContext.Provider>,
    ),
  );
};

beforeEach(() => {
  jest.clearAllMocks();
  (useUpdate as jest.Mock).mockReturnValue({ mutate: mockMutateUpdate });
  (useDelete as jest.Mock).mockReturnValue({ mutate: mockMutateDelete });
  (useSnackBarProfil as jest.Mock).mockReturnValue({
    showSuccess: mockShowSuccess,
    showUpdateError: mockShowUpdateError,
    showDeleteError: mockShowDeleteError,
  });
});

describe("Profil - display elements", () => {
  it("should display the profile title", () => {
    const { getByText } = renderProfil();
    expect(getByText(t("profil.profilTitle"))).toBeOnTheScreen();
  });

  it("should display username and email inputs pre-filled with user data", () => {
    const { getByTestId } = renderProfil();
    expect(
      getByTestId("username-input").props.value,
    ).toBe("testuser");
    expect(
      getByTestId("email-input").props.value,
    ).toBe("test@test.com");
  });

  it("should display update and delete buttons", () => {
    const { getByText } = renderProfil();
    expect(getByText(t("profil.updateProfil"))).toBeOnTheScreen();
    expect(getByText(t("profil.deleteAccount"))).toBeOnTheScreen();
  });
});

describe("Profil - form validation", () => {
  it("should display required error when username is empty", async () => {
    const { getByText, getByTestId } = renderProfil();
    fireEvent.changeText(
      getByTestId("username-input"),
      "",
    );
    fireEvent.press(getByText(t("profil.updateProfil")));
    await waitFor(() => {
      expect(
        getByText(t("authentification.fieldRequired")),
      ).toBeOnTheScreen();
    });
  });

  it("should display required error when email is empty", async () => {
    const { getByText, getByTestId } = renderProfil();
    fireEvent.changeText(
      getByTestId("email-input"),
      "",
    );
    fireEvent.press(getByText(t("profil.updateProfil")));
    await waitFor(() => {
      expect(
        getByText(t("authentification.fieldRequired")),
      ).toBeOnTheScreen();
    });
  });

  it("should display invalid email error when email format is wrong", async () => {
    const { getByText, getByTestId } = renderProfil();
    fireEvent.changeText(
      getByTestId("email-input"),
      "invalid-email",
    );
    fireEvent.press(getByText(t("profil.updateProfil")));
    await waitFor(() => {
      expect(
        getByText(t("authentification.invalidEmail")),
      ).toBeOnTheScreen();
    });
  });
});

describe("Profil - update", () => {
  it("should call mutateUpdate with correct data on submit", async () => {
    const { getByText, getByTestId } = renderProfil();
    fireEvent.changeText(
      getByTestId("username-input"),
      "newuser",
    );
    fireEvent.changeText(
      getByTestId("email-input"),
      "new@test.com",
    );
    fireEvent.press(getByText(t("profil.updateProfil")));
    await waitFor(() => {
      expect(mockMutateUpdate).toHaveBeenCalledWith(
        { id: "1", username: "newuser", email: "new@test.com" },
        expect.objectContaining({
          onSuccess: expect.any(Function),
          onError: expect.any(Function),
        }),
      );
    });
  });

  it("should call updateUser and showSuccess on update success", async () => {
    mockMutateUpdate.mockImplementation(
      (_data: unknown, options: { onSuccess: () => void }) => {
        options.onSuccess();
      },
    );
    const { getByText } = renderProfil();
    fireEvent.press(getByText(t("profil.updateProfil")));
    await waitFor(() => {
      expect(mockUpdateUser).toHaveBeenCalled();
      expect(mockShowSuccess).toHaveBeenCalled();
    });
  });

  it("should call showUpdateError on update failure", async () => {
    mockMutateUpdate.mockImplementation(
      (_data: unknown, options: { onError: (e: { message: string }) => void }) => {
        options.onError({ message: "profil.impossibleToUpdateProfil" });
      },
    );
    const { getByText } = renderProfil();
    fireEvent.press(getByText(t("profil.updateProfil")));
    await waitFor(() => {
      expect(mockShowUpdateError).toHaveBeenCalledWith(
        "profil.impossibleToUpdateProfil",
      );
    });
  });
});

describe("Profil - delete modal", () => {
  it("should not show the modal by default", () => {
    const { queryByText } = renderProfil();
    expect(queryByText(t("profil.confirmDeleteAccount"))).toBeNull();
  });

  it("should open the modal when pressing delete button", () => {
    const { getByText } = renderProfil();
    fireEvent.press(getByText(t("profil.deleteAccount")));
    expect(getByText(t("profil.confirmDeleteAccount"))).toBeOnTheScreen();
  });

  it("should close the modal when pressing cancel", () => {
    const { getByText, queryByText } = renderProfil();
    fireEvent.press(getByText(t("profil.deleteAccount")));
    fireEvent.press(getByText(t("profil.cancel")));
    expect(queryByText(t("profil.confirmDeleteAccount"))).toBeNull();
  });

  it("should call mutateDelete with user id when pressing confirm", () => {
    const { getByText } = renderProfil();
    fireEvent.press(getByText(t("profil.deleteAccount")));
    fireEvent.press(getByText(t("profil.confirm")));
    expect(mockMutateDelete).toHaveBeenCalledWith(
      { id: "1" },
      expect.objectContaining({
        onSuccess: expect.any(Function),
        onError: expect.any(Function),
      }),
    );
  });

  it("should call logout on delete success", () => {
    mockMutateDelete.mockImplementation(
      (_data: unknown, options: { onSuccess: () => void }) => {
        options.onSuccess();
      },
    );
    const { getByText } = renderProfil();
    fireEvent.press(getByText(t("profil.deleteAccount")));
    fireEvent.press(getByText(t("profil.confirm")));
    expect(mockLogout).toHaveBeenCalled();
  });

  it("should close modal and call showDeleteError on delete failure", () => {
    mockMutateDelete.mockImplementation(
      (_data: unknown, options: { onError: (e: { message: string }) => void }) => {
        options.onError({ message: "profil.impossibleToDeleteAccount" });
      },
    );
    const { getByText, queryByText } = renderProfil();
    fireEvent.press(getByText(t("profil.deleteAccount")));
    fireEvent.press(getByText(t("profil.confirm")));
    expect(queryByText(t("profil.confirmDeleteAccount"))).toBeNull();
    expect(mockShowDeleteError).toHaveBeenCalledWith(
      "profil.impossibleToDeleteAccount",
    );
  });
});

describe("Profil - legal modal", () => {
  it("should display the legal link", () => {
    const { getByText } = renderProfil();
    expect(getByText(t("profil.legalLink"))).toBeOnTheScreen();
  });

  it("should not show the legal modal by default", () => {
    const { queryByTestId } = renderProfil();
    expect(queryByTestId("legal-tab-terms")).toBeNull();
  });

  it("should open the legal modal when pressing the legal link", () => {
    const { getByText, getByTestId } = renderProfil();
    fireEvent.press(getByText(t("profil.legalLink")));
    expect(getByTestId("legal-tab-terms")).toBeOnTheScreen();
  });

  it("should close the legal modal when pressing the close button", () => {
    const { getByText, getByTestId, queryByTestId } = renderProfil();
    fireEvent.press(getByText(t("profil.legalLink")));
    fireEvent.press(getByTestId("legal-close"));
    expect(queryByTestId("legal-tab-terms")).toBeNull();
  });
});
