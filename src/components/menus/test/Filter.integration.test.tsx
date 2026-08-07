/**
 * Tests d'intégration — Filter
 * Couches réelles : useGenerateMenu, useUpdateDietAllergies, useSnackBarMenus, useSnackBar
 * Couches mockées  : api (réseau), expo-router, react-native-toast-message
 */
import { render, fireEvent, waitFor } from "@testing-library/react-native";
import { createElement } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Toast from "react-native-toast-message";
import { router } from "expo-router";
import { Filter } from "../filter/Filter";
import { AuthContext } from "../../../contexts/AuthContext";
import { DietAllergiesContext } from "../../../contexts/DietAllergiesContext";
import { api } from "../../../../lib/axios";
import { type DayResponse } from "../../../types/menu";
import { toLocalDateString } from "../../../utils/formatDate";

jest.mock("../../../../lib/axios", () => ({
  api: { get: jest.fn(), put: jest.fn() },
}));

jest.mock("expo-router", () => ({
  router: { navigate: jest.fn() },
}));

jest.mock("react-native-toast-message", () => ({
  __esModule: true,
  default: { show: jest.fn() },
}));

jest.mock("@expo/vector-icons");

const mockMenu: DayResponse[] = [
  {
    day: 1,
    breakfast: {
      meal: { id: 1, titleFr: "Tartines", titleEn: "Toast", imageUrl: null, recipeId: null },
      fruit: { id: 2, titleFr: "Banane", titleEn: "Banana", imageUrl: null, recipeId: null },
    },
    lunch: {
      maindish: { id: 3, titleFr: "Poulet", titleEn: "Chicken", imageUrl: null, recipeId: null },
      garniture: null,
      starter: null,
      dessert: null,
    },
    dinner: {
      maindish: { id: 4, titleFr: "Soupe", titleEn: "Soup", imageUrl: null, recipeId: null },
      garniture: null,
      starter: null,
      dessert: null,
    },
  },
];

let queryClient: QueryClient;

const renderFilter = () => {
  queryClient = new QueryClient({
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
          user: { id: "1", username: "testuser", email: "test@test.com" },
          login: jest.fn(),
          logout: jest.fn(),
          updateUser: jest.fn(),
        }}
      >
        <DietAllergiesContext.Provider
          value={{ diet: "omnivore", allergies: [], setDiet: jest.fn(), setAllergies: jest.fn() }}
        >
          <Filter />
        </DietAllergiesContext.Provider>
      </AuthContext.Provider>,
    ),
  );
};

beforeEach(() => jest.clearAllMocks());

describe("Filter - intégration génération de menu", () => {
  it("should call PUT then GET, store menu in cache and navigate to /menu/list after pressing generate", async () => {
    (api.put as jest.Mock).mockResolvedValue({ data: {} });
    (api.get as jest.Mock).mockResolvedValue({ data: mockMenu });

    const { getByText } = renderFilter();
    fireEvent.press(getByText("menus.generate"));

    await waitFor(() => {
      expect(api.put).toHaveBeenCalledWith(
        "/users/1/diet-allergies",
        { diet: "omnivore", allergies: [] },
      );
      expect(router.navigate).toHaveBeenCalledWith("/menu/list");
      expect(queryClient.getQueryData(["menu", "1"])).toEqual(
        mockMenu.map(day => ({ ...day, date: toLocalDateString(new Date()) })),
      );
    });
  });

  it("should show an error toast and not call GET when PUT fails", async () => {
    (api.put as jest.Mock).mockRejectedValue(new Error("Network error"));

    const { getByText } = renderFilter();
    fireEvent.press(getByText("menus.generate"));

    await waitFor(() => {
      expect(Toast.show).toHaveBeenCalledWith(
        expect.objectContaining({ type: "error" }),
      );
      expect(api.get).not.toHaveBeenCalled();
    });
  });

  it("should show an error toast when GET fails after a successful PUT", async () => {
    (api.put as jest.Mock).mockResolvedValue({ data: {} });
    (api.get as jest.Mock).mockRejectedValue(new Error("Network error"));

    const { getByText } = renderFilter();
    fireEvent.press(getByText("menus.generate"));

    await waitFor(() => {
      expect(Toast.show).toHaveBeenCalledWith(
        expect.objectContaining({ type: "error" }),
      );
    });
  });
});
