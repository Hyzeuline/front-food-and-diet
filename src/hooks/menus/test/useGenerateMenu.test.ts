import { createElement, type ReactNode } from "react";
import { renderHook, act, waitFor } from "@testing-library/react-native";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useGenerateMenu } from "../useGenerateMenu";
import { api } from "../../../../lib/axios";
import { toLocalDateString } from "../../../utils/formatDate";
import { router } from "expo-router";

jest.mock("../../../../lib/axios", () => ({
  api: { get: jest.fn() },
}));

jest.mock("expo-router", () => ({
  router: { navigate: jest.fn() },
}));

jest.mock("react-i18next", () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}));

jest.mock("react-native-toast-message", () => ({
  show: jest.fn(),
}));

jest.mock("../useUpdateDietAllergies", () => ({
  useUpdateDietAllergies: () => ({ mutateAsync: jest.fn().mockResolvedValue(undefined) }),
}));

jest.mock("expo-image", () => ({
  Image: { prefetch: jest.fn() },
}));

let queryClient: QueryClient;

const createWrapper = () => {
  queryClient = new QueryClient({
    defaultOptions: { mutations: { retry: false } },
  });
  return ({ children }: { children: ReactNode }) =>
    createElement(QueryClientProvider, { client: queryClient }, children);
};

beforeEach(() => jest.clearAllMocks());

describe("useGenerateMenu", () => {
  it("should store menu with a calendar date per day and navigate to /menu/list on success", async () => {
    const mockMenu = [{ day: 1 }, { day: 2 }];
    (api.get as jest.Mock).mockResolvedValue({ data: mockMenu });

    const { result } = renderHook(() => useGenerateMenu(), {
      wrapper: createWrapper(),
    });

    await act(async () => {
      result.current.mutate();
    });

    await waitFor(() => {
      const cached = queryClient.getQueryData(["menu", undefined]) as {
        day: number;
        date: string;
      }[];
      const today = new Date();
      const tomorrow = new Date();
      tomorrow.setDate(today.getDate() + 1);
      expect(cached).toEqual([
        { day: 1, date: toLocalDateString(today) },
        { day: 2, date: toLocalDateString(tomorrow) },
      ]);
      expect(router.navigate).toHaveBeenCalledWith("/menu/list");
    });
  });
});
