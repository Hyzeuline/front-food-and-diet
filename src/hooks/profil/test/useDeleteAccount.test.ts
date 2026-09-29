import { createElement, type ReactNode } from "react";
import { renderHook, act, waitFor } from "@testing-library/react-native";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useDelete } from "../useDeleteAccount";
import { api } from "../../../../lib/axios";

jest.mock("../../../../lib/axios", () => ({ api: { delete: jest.fn() } }));

const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: { mutations: { retry: false } },
  });
  return ({ children }: { children: ReactNode }) =>
    createElement(QueryClientProvider, { client: queryClient }, children);
};

beforeEach(() => jest.clearAllMocks());

describe("useDelete", () => {
  it("should call DELETE /users/:id on success", async () => {
    (api.delete as jest.Mock).mockResolvedValue({ data: {} });

    const { result } = renderHook(() => useDelete(), { wrapper: createWrapper() });

    await act(async () => {
      result.current.mutate({ id: "1" });
    });

    await waitFor(() => {
      expect(api.delete).toHaveBeenCalledWith("/users/1");
      expect(result.current.isSuccess).toBe(true);
    });
  });

  it("should throw an error with the API message on failure", async () => {
    (api.delete as jest.Mock).mockRejectedValue({
      response: { data: { message: "Utilisateur non trouvé" } },
    });

    const { result } = renderHook(() => useDelete(), { wrapper: createWrapper() });

    await act(async () => {
      result.current.mutate({ id: "999" });
    });

    await waitFor(() => {
      expect(result.current.isError).toBe(true);
      expect(result.current.error?.message).toBe("Utilisateur non trouvé");
    });
  });
});
