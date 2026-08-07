/**
 * Tests d'intégration — Menus
 * Couches réelles : useGenerateMenu, useUpdateDietAllergies, useMenuDateNavigation, useSnackBarMenus,
 *                   HeaderMenu, DateList, ListMenu, FilterModal, RegenerateModal
 * Couches mockées  : api (réseau), expo-router, react-native-toast-message, getWeekDays
 */
import { render, fireEvent, waitFor } from "@testing-library/react-native";
import { createElement } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Toast from "react-native-toast-message";
import { router } from "expo-router";
import { Menus } from "../Menus";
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

jest.mock("../../../utils/menus/getWeekDays", () => ({
  getWeekDays: () =>
    Array.from({ length: 7 }, (_, i) => ({ id: i, day: `J${i + 1}`, number: i + 1 })),
}));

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

const newMenu: DayResponse[] = [
  {
    day: 1,
    breakfast: {
      meal: { id: 10, titleFr: "Croissant", titleEn: "Croissant", imageUrl: null, recipeId: null },
      fruit: { id: 11, titleFr: "Pomme", titleEn: "Apple", imageUrl: null, recipeId: null },
    },
    lunch: {
      maindish: { id: 12, titleFr: "Salade", titleEn: "Salad", imageUrl: null, recipeId: null },
      garniture: null,
      starter: null,
      dessert: null,
    },
    dinner: {
      maindish: { id: 13, titleFr: "Pâtes", titleEn: "Pasta", imageUrl: null, recipeId: null },
      garniture: null,
      starter: null,
      dessert: null,
    },
  },
];

let queryClient: QueryClient;

const renderMenus = (withMenu = false) => {
  queryClient = new QueryClient({
    defaultOptions: { mutations: { retry: false }, queries: { retry: false } },
  });
  if (withMenu) {
    queryClient.setQueryData(["menu", "1"], mockMenu);
  }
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
          <Menus />
        </DietAllergiesContext.Provider>
      </AuthContext.Provider>,
    ),
  );
};

beforeEach(() => jest.clearAllMocks());

describe("Menus - intégration régénération de menu", () => {
  it("should update query cache and navigate to /menu/list after confirming regeneration", async () => {
    (api.get as jest.Mock).mockResolvedValue({ data: newMenu });

    const { getByText, getByLabelText } = renderMenus(true);
    fireEvent.press(getByLabelText("menus.regenerate"));
    fireEvent.press(getByText("profil.confirm"));

    await waitFor(() => {
      expect(api.get).toHaveBeenCalledWith("/menus/generate");
      expect(queryClient.getQueryData(["menu", "1"])).toEqual(
        newMenu.map(day => ({ ...day, date: toLocalDateString(new Date()) })),
      );
      expect(router.navigate).toHaveBeenCalledWith("/menu/list");
    });
  });

  it("should show an error toast when regeneration fails", async () => {
    (api.get as jest.Mock).mockRejectedValue(new Error("Network error"));

    const { getByText, getByLabelText } = renderMenus(true);
    fireEvent.press(getByLabelText("menus.regenerate"));
    fireEvent.press(getByText("profil.confirm"));

    await waitFor(() => {
      expect(Toast.show).toHaveBeenCalledWith(
        expect.objectContaining({ type: "error" }),
      );
    });
  });

  it("should close RegenerateModal when pressing cancel without making API call", async () => {
    const { getByText, queryByText, getByLabelText } = renderMenus(true);
    fireEvent.press(getByLabelText("menus.regenerate"));
    expect(getByText("menus.regenerateTitle")).toBeOnTheScreen();

    fireEvent.press(getByText("profil.cancel"));

    await waitFor(() => {
      expect(queryByText("menus.regenerateTitle")).toBeNull();
      expect(api.get).not.toHaveBeenCalled();
    });
  });
});

describe("Menus - intégration mise à jour régime/allergies", () => {
  it("should show success toast after confirming diet/allergies update from FilterModal", async () => {
    (api.put as jest.Mock).mockResolvedValue({ data: {} });

    const { getByText, getByLabelText } = renderMenus(true);
    fireEvent.press(getByLabelText("menus.updateDietAllergies"));
    fireEvent.press(getByText("profil.confirm"));

    await waitFor(() => {
      expect(api.put).toHaveBeenCalledWith(
        "/users/1/diet-allergies",
        { diet: "omnivore", allergies: [] },
      );
      expect(Toast.show).toHaveBeenCalledWith(
        expect.objectContaining({ type: "success" }),
      );
    });
  });
});
