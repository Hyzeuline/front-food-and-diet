import { createElement, type ReactNode } from "react";
import { renderHook, act, waitFor } from "@testing-library/react-native";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useLogin } from "../useLogin";
import { api } from "../../../../lib/axios";

jest.mock("../../../../lib/axios", () => ({ api: { post: jest.fn() } }));
jest.mock("jwt-decode", () => ({
  jwtDecode: () => ({ id: "1", username: "iseline", email: "iseline@gmail.com" }),
}));

const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: { mutations: { retry: false } },
  });
  return ({ children }: { children: ReactNode }) =>
    createElement(QueryClientProvider, { client: queryClient }, children);
};

beforeEach(() => jest.clearAllMocks());

describe("useLogin", () => {
  it("should return token, username and cguVersion on success", async () => {
    (api.post as jest.Mock).mockResolvedValue({
      data: { token: "valid.token.here", cguVersion: "1.0" },
    });

    const { result } = renderHook(() => useLogin(), { wrapper: createWrapper() });

    await act(async () => {
      result.current.mutate({ email: "iseline@gmail.com", password: "Password123." });
    });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
      expect(result.current.data).toEqual({
        token: "valid.token.here",
        username: "iseline",
        cguVersion: "1.0",
      });
    });
  });

  it("should return cguVersion as null when not provided", async () => {
    (api.post as jest.Mock).mockResolvedValue({
      data: { token: "valid.token.here", cguVersion: null },
    });

    const { result } = renderHook(() => useLogin(), { wrapper: createWrapper() });

    await act(async () => {
      result.current.mutate({ email: "iseline@gmail.com", password: "Password123." });
    });

    await waitFor(() => {
      expect(result.current.data?.cguVersion).toBeNull();
    });
  });

  it("should throw an error with the API message on failure", async () => {
    (api.post as jest.Mock).mockRejectedValue({
      response: { data: { message: "Le mot de passe ou l'email est incorrect" } },
    });

    const { result } = renderHook(() => useLogin(), { wrapper: createWrapper() });

    await act(async () => {
      result.current.mutate({ email: "iseline@gmail.com", password: "wrong" });
    });

    await waitFor(() => {
      expect(result.current.isError).toBe(true);
      expect(result.current.error?.message).toBe("Le mot de passe ou l'email est incorrect");
    });
  });
});
