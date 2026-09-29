import { createElement, type ReactNode } from "react";
import { renderHook, waitFor } from "@testing-library/react-native";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AuthContext } from "../../../contexts/AuthContext";
import { useDailyNutrition } from "../useDailyNutrition";
import { api } from "../../../../lib/axios";

jest.mock("../../../../lib/axios", () => ({ api: { get: jest.fn() } }));

const createWrapper = (entries: unknown[]) => {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  (api.get as jest.Mock).mockResolvedValue({ data: entries });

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

describe("useDailyNutrition", () => {
  it("should return null average and label when no entries", async () => {
    const { result } = renderHook(() => useDailyNutrition(), {
      wrapper: createWrapper([]),
    });

    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(result.current.average).toBeNull();
    expect(result.current.label).toBeNull();
    expect(result.current.analyzedCount).toBe(0);
  });

  it("should compute average score from analyzed entries", async () => {
    const entries = [
      { mealType: "lunch", analysis: { score: 4 } },
      { mealType: "dinner", analysis: { score: 6 } },
    ];

    const { result } = renderHook(() => useDailyNutrition(), {
      wrapper: createWrapper(entries),
    });

    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(result.current.average).toBe(5);
    expect(result.current.analyzedCount).toBe(2);
  });

  it("should ignore entries without analysis score", async () => {
    const entries = [
      { mealType: "lunch", analysis: null },
      { mealType: "dinner", analysis: { score: 6 } },
    ];

    const { result } = renderHook(() => useDailyNutrition(), {
      wrapper: createWrapper(entries),
    });

    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(result.current.average).toBe(6);
    expect(result.current.analyzedCount).toBe(1);
  });

  it("should ignore snack entries in analyzedCount", async () => {
    const entries = [
      { mealType: "snack", analysis: { score: 3 } },
      { mealType: "lunch", analysis: { score: 5 } },
    ];

    const { result } = renderHook(() => useDailyNutrition(), {
      wrapper: createWrapper(entries),
    });

    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(result.current.analyzedCount).toBe(1);
  });
});
