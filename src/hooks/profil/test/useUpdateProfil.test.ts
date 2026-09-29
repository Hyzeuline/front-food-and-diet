import { createElement, type ReactNode } from "react";
import { renderHook, act, waitFor } from "@testing-library/react-native";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useUpdate } from "../useUpdateProfil";
import { api } from "../../../../lib/axios";

jest.mock("../../../../lib/axios", () => ({ api: { put: jest.fn() } }));

const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: { mutations: { retry: false } },
  });
  return ({ children }: { children: ReactNode }) =>
    createElement(QueryClientProvider, { client: queryClient }, children);
};

beforeEach(() => jest.clearAllMocks());

describe("useUpdate", () => {
  it("should call PUT /users/:id with the correct body", async () => {
    (api.put as jest.Mock).mockResolvedValue({ data: {} });

    const { result } = renderHook(() => useUpdate(), { wrapper: createWrapper() });

    await act(async () => {
      result.current.mutate({ id: "1", username: "Iseline" });
    });

    await waitFor(() => {
      expect(api.put).toHaveBeenCalledWith("/users/1", { username: "Iseline" });
      expect(result.current.isSuccess).toBe(true);
    });
  });

  it("should call PUT with only provided fields", async () => {
    (api.put as jest.Mock).mockResolvedValue({ data: {} });

    const { result } = renderHook(() => useUpdate(), { wrapper: createWrapper() });

    await act(async () => {
      result.current.mutate({ id: "1", email: "new@gmail.com" });
    });

    await waitFor(() => {
      expect(api.put).toHaveBeenCalledWith("/users/1", { email: "new@gmail.com" });
    });
  });

  it("should throw an error with the API message on failure", async () => {
    (api.put as jest.Mock).mockRejectedValue({
      response: { data: { message: "Email déjà utilisé" } },
    });

    const { result } = renderHook(() => useUpdate(), { wrapper: createWrapper() });

    await act(async () => {
      result.current.mutate({ id: "1", email: "taken@gmail.com" });
    });

    await waitFor(() => {
      expect(result.current.isError).toBe(true);
      expect(result.current.error?.message).toBe("Email déjà utilisé");
    });
  });
});
