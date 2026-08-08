import { createElement, type ReactNode } from "react";
import { renderHook, act, waitFor } from "@testing-library/react-native";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useAddToDiary } from "../useAddToDiary";
import { api } from "../../../../lib/axios";

jest.mock("../../../../lib/axios", () => ({ api: { post: jest.fn() } }));

const mockShowAddSuccess = jest.fn();
jest.mock("../useSnackBarDiary", () => ({
  useSnackBarDiary: () => ({ showAddSuccess: mockShowAddSuccess }),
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
  date: new Date("2026-07-26T00:00:00Z"),
  mealType: "lunch" as const,
  description: null,
  photos: [] as string[],
  fromMenu: false,
};

beforeEach(() => jest.clearAllMocks());

describe("useAddToDiary", () => {
  it("should POST to /diary-food, invalidate the cache and show success", async () => {
    (api.post as jest.Mock).mockResolvedValue({ data: {} });

    const { result } = renderHook(() => useAddToDiary(), {
      wrapper: createWrapper(),
    });

    await act(async () => {
      result.current.mutate(payload);
    });

    await waitFor(() => {
      expect(api.post).toHaveBeenCalledWith(
        "/diary-food",
        expect.anything(),
        expect.objectContaining({ headers: expect.any(Object) }),
      );
      expect(invalidateSpy).toHaveBeenCalledWith(
        expect.objectContaining({ queryKey: ["diary-food"] }),
      );
      expect(mockShowAddSuccess).toHaveBeenCalled();
    });
  });

  it("should still invalidate on error but not show success", async () => {
    (api.post as jest.Mock).mockRejectedValue(new Error("nope"));

    const { result } = renderHook(() => useAddToDiary(), {
      wrapper: createWrapper(),
    });

    await act(async () => {
      result.current.mutate(payload);
    });

    await waitFor(() => {
      expect(invalidateSpy).toHaveBeenCalledWith(
        expect.objectContaining({ queryKey: ["diary-food"] }),
      );
      expect(mockShowAddSuccess).not.toHaveBeenCalled();
    });
  });
});
