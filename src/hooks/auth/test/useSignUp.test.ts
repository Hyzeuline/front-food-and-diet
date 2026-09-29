import { createElement, type ReactNode } from "react";
import { renderHook, act, waitFor } from "@testing-library/react-native";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useSignUp } from "../useSignUp";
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

const validPayload = {
  email: "iseline@gmail.com",
  username: "iseline",
  password: "Password123.",
  cguVersion: "1.0",
  consentHealthData: true,
};

beforeEach(() => jest.clearAllMocks());

describe("useSignUp", () => {
  it("should return token and username on success", async () => {
    (api.post as jest.Mock).mockResolvedValue({
      data: { token: "valid.token.here" },
    });

    const { result } = renderHook(() => useSignUp(), { wrapper: createWrapper() });

    await act(async () => {
      result.current.mutate(validPayload);
    });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
      expect(result.current.data).toEqual({
        token: "valid.token.here",
        username: "iseline",
      });
    });
  });

  it("should call the signup endpoint with the correct payload", async () => {
    (api.post as jest.Mock).mockResolvedValue({ data: { token: "t" } });

    const { result } = renderHook(() => useSignUp(), { wrapper: createWrapper() });

    await act(async () => {
      result.current.mutate(validPayload);
    });

    await waitFor(() => {
      expect(api.post).toHaveBeenCalledWith("/users/signup", validPayload);
    });
  });

  it("should throw an error with the API message on failure", async () => {
    (api.post as jest.Mock).mockRejectedValue({
      response: { data: { message: "Cet email est déjà utilisé" } },
    });

    const { result } = renderHook(() => useSignUp(), { wrapper: createWrapper() });

    await act(async () => {
      result.current.mutate(validPayload);
    });

    await waitFor(() => {
      expect(result.current.isError).toBe(true);
      expect(result.current.error?.message).toBe("Cet email est déjà utilisé");
    });
  });
});
