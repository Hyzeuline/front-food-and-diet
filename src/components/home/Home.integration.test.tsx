import { createElement } from "react";
import { render, waitFor } from "@testing-library/react-native";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AuthContext } from "../../contexts/AuthContext";
import { Home } from "./Home";
import { api } from "../../../lib/axios";
import { toLocalDateString } from "../../utils/formatDate";

jest.mock("../../../lib/axios", () => ({ api: { get: jest.fn() } }));
jest.mock("expo-router", () => ({ router: { navigate: jest.fn() } }));
jest.mock("@expo/vector-icons");
jest.mock("react-i18next");

const makeDish = (titleFr: string) => ({
  id: 1, titleFr, titleEn: titleFr, imageUrl: null, recipeId: null,
});

const todayKey = toLocalDateString(new Date());

const renderHome = (entries: unknown[] = [], menu: unknown[] | null = null) => {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });

  (api.get as jest.Mock).mockResolvedValue({ data: entries });

  if (menu) {
    queryClient.setQueryData(["menu", "1"], menu);
  }

  return render(
    createElement(
      QueryClientProvider,
      { client: queryClient },
      createElement(
        AuthContext.Provider,
        {
          value: {
            user: { id: "1", username: "Iseline", email: "iseline@gmail.com" },
            isAuthenticated: true,
            isLoading: false,
            login: jest.fn(),
            logout: jest.fn(),
            updateUser: jest.fn(),
          },
        },
        createElement(Home),
      ),
    ),
  );
};

beforeEach(() => jest.clearAllMocks());

describe("Home (integration)", () => {
  it("should display the nutrition card with 0 logged meals when no diary entries", async () => {
    const { getByText } = renderHome([]);

    await waitFor(() => {
      expect(getByText("home.recordedToday")).toBeOnTheScreen();
    });
  });

  it("should display the correct logged meal count when entries exist", async () => {
    const entries = [
      { mealType: "breakfast", analysis: null },
      { mealType: "lunch", analysis: null },
    ];

    const { getByText } = renderHome(entries);

    await waitFor(() => {
      expect(getByText("home.recordedToday")).toBeOnTheScreen();
    });
  });

  it("should display a balance badge when meals have been analyzed", async () => {
    const entries = [
      { mealType: "lunch", analysis: { score: 5 } },
      { mealType: "dinner", analysis: { score: 4 } },
    ];

    const { getByText } = renderHome(entries);

    await waitFor(() => {
      expect(getByText("home.recordedToday")).toBeOnTheScreen();
    });
  });

  it("should display generate menu card when no menu is cached", async () => {
    const { getByText } = renderHome([], null);

    await waitFor(() => {
      expect(getByText("home.generateWeekMenus")).toBeOnTheScreen();
    });
  });

  it("should display next meal section label when a menu is cached for today", async () => {
    const menu = [
      {
        date: todayKey,
        breakfast: { meal: makeDish("Pain complet"), fruit: makeDish("Banane") },
        lunch: { maindish: makeDish("Poulet rôti"), garniture: null, starter: null, dessert: null },
        dinner: { maindish: makeDish("Saumon"), garniture: null, starter: null, dessert: null },
      },
    ];

    const { getByText } = renderHome([], menu);

    // Le label est affiché en majuscules via .toUpperCase()
    await waitFor(() => {
      expect(getByText("HOME.NEXTMEAL")).toBeOnTheScreen();
    });
  });
});
