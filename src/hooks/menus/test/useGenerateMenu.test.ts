import { createElement, type ReactNode } from "react";
import { renderHook, act, waitFor } from "@testing-library/react-native";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useGenerateMenu } from "../useGenerateMenu";
import { api } from "../../../../lib/axios";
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
  it("should store menu in query cache and navigate to /menu/list on success", async () => {
    const mockMenu = [{ day: 1 }];
    (api.get as jest.Mock).mockResolvedValue({ data: mockMenu });

    const { result } = renderHook(() => useGenerateMenu(), {
      wrapper: createWrapper(),
    });

    await act(async () => {
      result.current.mutate();
    });

    await waitFor(() => {
      expect(queryClient.getQueryData(["menu", undefined])).toEqual(mockMenu);
      expect(router.navigate).toHaveBeenCalledWith("/menu/list");
    });
  });
});
