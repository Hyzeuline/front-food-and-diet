import { createElement, type ReactNode } from "react";
import { renderHook, act, waitFor } from "@testing-library/react-native";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useUpdateMeal } from "../useUpdateMeal";
import { api } from "../../../../lib/axios";

jest.mock("../../../../lib/axios", () => ({ api: { patch: jest.fn() } }));

const mockShowEditSuccess = jest.fn();
jest.mock("../useSnackBarDiary", () => ({
  useSnackBarDiary: () => ({ showEditSuccess: mockShowEditSuccess }),
}));

let queryClient: QueryClient;
let invalidateSpy: jest.SpyInstance;

const createWrapper = () => {
  queryClient = new QueryClient({
    defaultOptions: { mutations: { retry: false } },
  });
  invalidateSpy = jest.spyOn(queryClient, "invalidateQueries");
  return ({ children }: { children: ReactNode }) =>
    createElement(QueryClientProvider, { client: queryClient }, children);
};

const payload = {
  id: 7,
  date: new Date("2026-07-26T00:00:00Z"),
  mealType: "dinner" as const,
  description: "pasta",
  photos: [] as string[],
};

beforeEach(() => jest.clearAllMocks());

describe("useUpdateMeal", () => {
  it("should PATCH the meal, invalidate the cache and show success", async () => {
    (api.patch as jest.Mock).mockResolvedValue({ data: {} });

    const { result } = renderHook(() => useUpdateMeal(), {
      wrapper: createWrapper(),
    });

    await act(async () => {
      result.current.mutate(payload);
    });

    await waitFor(() => {
      expect(api.patch).toHaveBeenCalledWith(
        "/diary-food/7",
        expect.anything(),
        expect.objectContaining({ headers: expect.any(Object) }),
      );
      expect(invalidateSpy).toHaveBeenCalledWith(
        expect.objectContaining({ queryKey: ["diary-food"] }),
      );
      expect(mockShowEditSuccess).toHaveBeenCalled();
    });
  });

  it("should not show success on error", async () => {
    (api.patch as jest.Mock).mockRejectedValue(new Error("nope"));

    const { result } = renderHook(() => useUpdateMeal(), {
      wrapper: createWrapper(),
    });

    await act(async () => {
      result.current.mutate(payload);
    });

    await waitFor(() => {
      expect(mockShowEditSuccess).not.toHaveBeenCalled();
    });
  });
});
