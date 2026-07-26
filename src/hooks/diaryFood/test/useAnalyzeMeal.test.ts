import { createElement, type ReactNode } from "react";
import { renderHook, act, waitFor } from "@testing-library/react-native";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useAnalyzeMeal } from "../useAnalyzeMeal";
import { api } from "../../../../lib/axios";

jest.mock("../../../../lib/axios", () => ({ api: { post: jest.fn() } }));

const mockShowAnalyzeError = jest.fn();
jest.mock("../useSnackBarDiary", () => ({
  useSnackBarDiary: () => ({ showAnalyzeError: mockShowAnalyzeError }),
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

describe("useAnalyzeMeal", () => {
  it("should POST to /meal-analysis/{id} and invalidate the diary cache on success", async () => {
    (api.post as jest.Mock).mockResolvedValue(undefined);

    const { result } = renderHook(() => useAnalyzeMeal(), {
      wrapper: createWrapper(),
    });

    await act(async () => {
      result.current.mutate(42);
    });

    await waitFor(() => {
      expect(api.post).toHaveBeenCalledWith("/meal-analysis/42");
      expect(invalidateSpy).toHaveBeenCalledWith(
        expect.objectContaining({ queryKey: ["diary-food"] }),
      );
    });
  });

  it("should show an analyze error on failure", async () => {
    (api.post as jest.Mock).mockRejectedValue(new Error("nope"));

    const { result } = renderHook(() => useAnalyzeMeal(), {
      wrapper: createWrapper(),
    });

    await act(async () => {
      result.current.mutate(42);
    });

    await waitFor(() => {
      expect(mockShowAnalyzeError).toHaveBeenCalled();
    });
  });
});
