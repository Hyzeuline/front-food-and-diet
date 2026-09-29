import { createElement, type ReactNode } from "react";
import { renderHook, waitFor } from "@testing-library/react-native";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AuthContext } from "../../../contexts/AuthContext";
import { useMealProgressToday, TOTAL_MEALS_PER_DAY } from "../useMealProgressToday";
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

describe("useMealProgressToday", () => {
  it("should return 0 logged meals when no entries", async () => {
    const { result } = renderHook(() => useMealProgressToday(), {
      wrapper: createWrapper([]),
    });

    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(result.current.logged).toBe(0);
    expect(result.current.total).toBe(TOTAL_MEALS_PER_DAY);
  });

  it("should count distinct main meal types", async () => {
    const entries = [
      { mealType: "breakfast" },
      { mealType: "lunch" },
      { mealType: "dinner" },
    ];

    const { result } = renderHook(() => useMealProgressToday(), {
      wrapper: createWrapper(entries),
    });

    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(result.current.logged).toBe(3);
  });

  it("should not count snack as a main meal", async () => {
    const entries = [{ mealType: "lunch" }, { mealType: "snack" }];

    const { result } = renderHook(() => useMealProgressToday(), {
      wrapper: createWrapper(entries),
    });

    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(result.current.logged).toBe(1);
  });

  it("should count a meal type only once even if logged twice", async () => {
    const entries = [{ mealType: "lunch" }, { mealType: "lunch" }];

    const { result } = renderHook(() => useMealProgressToday(), {
      wrapper: createWrapper(entries),
    });

    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(result.current.logged).toBe(1);
  });
});
