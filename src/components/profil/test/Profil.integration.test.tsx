/**
 * Tests d'intégration — Profil
 * Couches réelles : useProfilActions, useUpdate, useDelete, useSnackBarProfil, useSnackBar
 * Couches mockées  : api (réseau), expo-router, react-native-toast-message, useLanguage
 */
import { render, fireEvent, waitFor } from "@testing-library/react-native";
import { createElement } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Toast from "react-native-toast-message";
import { Profil } from "../Profil";
import { AuthContext } from "../../../contexts/AuthContext";
import { api } from "../../../../lib/axios";

jest.mock("../../../../lib/axios", () => ({
  api: { put: jest.fn(), delete: jest.fn() },
}));

jest.mock("expo-router", () => ({
  router: { back: jest.fn(), navigate: jest.fn() },
}));

jest.mock("react-native-toast-message", () => ({
  __esModule: true,
  default: { show: jest.fn() },
}));

jest.mock("@expo/vector-icons");

jest.mock("../../../hooks/profil/useLanguage", () => ({
  useLanguage: jest.fn().mockReturnValue({
    currentLanguage: "fr",
    changeLanguage: jest.fn(),
  }),
}));

const mockLogout = jest.fn();
const mockUpdateUser = jest.fn();

const defaultUser = { id: "1", username: "testuser", email: "test@test.com" };

const renderProfil = () => {
  const queryClient = new QueryClient({
    defaultOptions: { mutations: { retry: false }, queries: { retry: false } },
  });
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

beforeEach(() => jest.clearAllMocks());

describe("Profil - intégration mise à jour", () => {
  it("should call updateUser and show success toast on successful update", async () => {
    (api.put as jest.Mock).mockResolvedValue({ data: { message: "ok" } });

    const { getByText, getByPlaceholderText } = renderProfil();
    fireEvent.changeText(getByPlaceholderText("authentification.username"), "newname");
    fireEvent.press(getByText("profil.updateProfil"));

    await waitFor(() => {
      expect(api.put).toHaveBeenCalledWith(
        "/users/1",
        expect.objectContaining({ username: "newname", email: "test@test.com" }),
      );
      expect(mockUpdateUser).toHaveBeenCalledWith(
        expect.objectContaining({ username: "newname" }),
      );
      expect(Toast.show).toHaveBeenCalledWith(
        expect.objectContaining({ type: "success" }),
      );
    });
  });

  it("should show an error toast when profile update fails", async () => {
    (api.put as jest.Mock).mockRejectedValue({
      response: { data: { message: "profil.impossibleToUpdateProfil" } },
    });

    const { getByText } = renderProfil();
    fireEvent.press(getByText("profil.updateProfil"));

    await waitFor(() => {
      expect(Toast.show).toHaveBeenCalledWith(
        expect.objectContaining({ type: "error" }),
      );
    });
  });
});

describe("Profil - intégration suppression de compte", () => {
  it("should call logout after successfully deleting the account", async () => {
    (api.delete as jest.Mock).mockResolvedValue({ data: { message: "ok" } });

    const { getByText } = renderProfil();
    fireEvent.press(getByText("profil.deleteAccount"));
    fireEvent.press(getByText("profil.confirm"));

    await waitFor(() => {
      expect(api.delete).toHaveBeenCalledWith("/users/1");
      expect(mockLogout).toHaveBeenCalled();
    });
  });

  it("should show an error toast and close modal when deletion fails", async () => {
    (api.delete as jest.Mock).mockRejectedValue({
      response: { data: { message: "profil.impossibleToDeleteAccount" } },
    });

    const { getByText, queryByText } = renderProfil();
    fireEvent.press(getByText("profil.deleteAccount"));
    fireEvent.press(getByText("profil.confirm"));

    await waitFor(() => {
      expect(queryByText("profil.confirmDeleteAccount")).toBeNull();
      expect(Toast.show).toHaveBeenCalledWith(
        expect.objectContaining({ type: "error" }),
      );
    });
  });
});
