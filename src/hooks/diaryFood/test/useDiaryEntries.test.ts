import { createElement, type ReactNode } from "react";
import { renderHook, waitFor } from "@testing-library/react-native";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useDiaryEntries } from "../useDiaryEntries";
import { api } from "../../../../lib/axios";

jest.mock("../../../../lib/axios", () => ({ api: { get: jest.fn() } }));

const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return ({ children }: { children: ReactNode }) =>
    createElement(QueryClientProvider, { client: queryClient }, children);
};

beforeEach(() => jest.clearAllMocks());

describe("useDiaryEntries", () => {
  it("should fetch diary entries for a given date", async () => {
    const mockEntries = [{ id: 1, mealType: "lunch", description: "Poulet" }];
    (api.get as jest.Mock).mockResolvedValue({ data: mockEntries });

    const { result } = renderHook(
      () => useDiaryEntries("1", new Date("2026-06-25")),
      { wrapper: createWrapper() },
    );

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toEqual(mockEntries);
    expect(api.get).toHaveBeenCalledWith("/diary-food", {
      params: { date: "2026-06-25" },
    });
  });

  it("should not fetch if userId is undefined", () => {
    renderHook(() => useDiaryEntries(undefined, new Date("2026-06-25")), {
      wrapper: createWrapper(),
    });

    expect(api.get).not.toHaveBeenCalled();
  });

  it("should return an empty array when the API returns no entries", async () => {
    (api.get as jest.Mock).mockResolvedValue({ data: [] });

    const { result } = renderHook(
      () => useDiaryEntries("1", new Date("2026-06-25")),
      { wrapper: createWrapper() },
    );

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toEqual([]);
  });
});
