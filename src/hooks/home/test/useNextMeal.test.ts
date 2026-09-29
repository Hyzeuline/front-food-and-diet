import { createElement, type ReactNode } from "react";
import { renderHook } from "@testing-library/react-native";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AuthContext } from "../../../contexts/AuthContext";
import { useNextMeal } from "../useNextMeal";
import { toLocalDateString } from "../../../utils/formatDate";

jest.mock("react-i18next", () => ({
  useTranslation: () => ({ i18n: { language: "fr" } }),
}));

const makeDish = (titleFr: string) => ({
  id: 1,
  titleFr,
  titleEn: titleFr,
  imageUrl: null,
  recipeId: null,
});

const today = new Date();
const todayKey = toLocalDateString(today);

const mockMenu = [
  {
    day: 0,
    date: todayKey,
    breakfast: { meal: makeDish("Pain complet"), fruit: makeDish("Banane") },
    lunch: { maindish: makeDish("Poulet rôti"), garniture: makeDish("Riz"), starter: null, dessert: null },
    dinner: { maindish: makeDish("Saumon"), garniture: null, starter: null, dessert: null },
  },
];

const createWrapper = (menu: unknown[] | null) => {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });

  if (menu) {
    queryClient.setQueryData(["menu", "1"], menu);
  }

  return ({ children }: { children: ReactNode }) =>
    createElement(
      QueryClientProvider,
      { client: queryClient },
      createElement(
        AuthContext.Provider,
        {
          value: {
            user: { id: "1", username: "iseline", email: "iseline@gmail.com" },
            isAuthenticated: true,
            isLoading: false,
            login: jest.fn(),
            logout: jest.fn(),
            updateUser: jest.fn(),
          },
        },
        children,
      ),
    );
};

beforeEach(() => jest.clearAllMocks());

describe("useNextMeal", () => {
  it("should return hasMenu false when no menu is cached", () => {
    const { result } = renderHook(() => useNextMeal(), {
      wrapper: createWrapper(null),
    });

    expect(result.current.hasMenu).toBe(false);
    expect(result.current.nextMeal).toBeNull();
  });

  it("should return hasMenu false when menu has no entry for today", () => {
    const menuWithoutToday = [{ ...mockMenu[0], date: "2020-01-01" }];
    const { result } = renderHook(() => useNextMeal(), {
      wrapper: createWrapper(menuWithoutToday),
    });

    expect(result.current.hasMenu).toBe(false);
    expect(result.current.nextMeal).toBeNull();
  });

  it("should return a valid mealType when menu exists for today", () => {
    const { result } = renderHook(() => useNextMeal(), {
      wrapper: createWrapper(mockMenu),
    });

    expect(result.current.hasMenu).toBe(true);
    expect(result.current.nextMeal).not.toBeNull();
    expect(["breakfast", "lunch", "dinner"]).toContain(result.current.nextMeal?.mealType);
  });

  it("should return a nextMeal with a non-empty dishes array when menu exists for today", () => {
    const { result } = renderHook(() => useNextMeal(), {
      wrapper: createWrapper(mockMenu),
    });

    expect(result.current.hasMenu).toBe(true);
    expect(Array.isArray(result.current.nextMeal?.dishes)).toBe(true);
    expect(result.current.nextMeal!.dishes.length).toBeGreaterThan(0);
  });
});
