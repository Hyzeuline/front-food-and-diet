import { createElement, type ReactNode } from "react";
import { renderHook, act, waitFor } from "@testing-library/react-native";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useDeleteMeal } from "../useDeleteMeal";
import { api } from "../../../../lib/axios";

jest.mock("../../../../lib/axios", () => ({ api: { delete: jest.fn() } }));

const mockShowDeleteSuccess = jest.fn();
const mockShowDeleteError = jest.fn();
jest.mock("../useSnackBarDiary", () => ({
  useSnackBarDiary: () => ({
    showDeleteSuccess: mockShowDeleteSuccess,
    showDeleteError: mockShowDeleteError,
  }),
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

beforeEach(() => jest.clearAllMocks());

describe("useDeleteMeal", () => {
  it("should DELETE the meal, invalidate the cache and show success", async () => {
    (api.delete as jest.Mock).mockResolvedValue(undefined);

    const { result } = renderHook(() => useDeleteMeal(), {
      wrapper: createWrapper(),
    });

    await act(async () => {
      result.current.mutate(42);
    });

    await waitFor(() => {
      expect(api.delete).toHaveBeenCalledWith("/diary-food/42");
      expect(invalidateSpy).toHaveBeenCalledWith(
        expect.objectContaining({ queryKey: ["diary-food"] }),
      );
      expect(mockShowDeleteSuccess).toHaveBeenCalled();
    });
  });

  it("should show an error and still invalidate on failure", async () => {
    (api.delete as jest.Mock).mockRejectedValue(new Error("nope"));

    const { result } = renderHook(() => useDeleteMeal(), {
      wrapper: createWrapper(),
    });

    await act(async () => {
      result.current.mutate(42);
    });

    await waitFor(() => {
      expect(mockShowDeleteError).toHaveBeenCalled();
      expect(invalidateSpy).toHaveBeenCalled();
      expect(mockShowDeleteSuccess).not.toHaveBeenCalled();
    });
  });
});
