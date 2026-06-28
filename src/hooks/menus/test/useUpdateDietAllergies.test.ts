import { createElement, type ReactNode } from "react";
import { renderHook, act, waitFor } from "@testing-library/react-native";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useUpdateDietAllergies } from "../useUpdateDietAllergies";
import { api } from "../../../../lib/axios";
import { AuthContext } from "../../../contexts/AuthContext";
import { DietAllergiesContext } from "../../../contexts/DietAllergiesContext";

jest.mock("../../../../lib/axios", () => ({
  api: { put: jest.fn() },
}));

const mockShowUpdateSuccess = jest.fn();
jest.mock("../useSnackBarMenus", () => ({
  useSnackBarMenus: () => ({ showUpdateSuccess: mockShowUpdateSuccess }),
}));

let queryClient: QueryClient;

const createWrapper = () => {
  queryClient = new QueryClient({
    defaultOptions: { mutations: { retry: false } },
  });
  return ({ children }: { children: ReactNode }) =>
    createElement(
      QueryClientProvider,
      { client: queryClient },
      createElement(
        AuthContext.Provider,
        {
          value: {
            isAuthenticated: true,
            isLoading: false,
            user: { id: "42", username: "test", email: null },
            login: jest.fn(),
            logout: jest.fn(),
            updateUser: jest.fn(),
          },
        },
        createElement(
          DietAllergiesContext.Provider,
          {
            value: {
              diet: "omnivore",
              allergies: ["gluten"],
              setDiet: jest.fn(),
              setAllergies: jest.fn(),
            },
          },
          children,
        ),
      ),
    );
};

beforeEach(() => jest.clearAllMocks());

describe("useUpdateDietAllergies", () => {
  it("should call api.put with user id, diet and allergies", async () => {
    (api.put as jest.Mock).mockResolvedValue({});

    const { result } = renderHook(() => useUpdateDietAllergies(), {
      wrapper: createWrapper(),
    });

    await act(async () => {
      result.current.mutate();
    });

    await waitFor(() => {
      expect(api.put).toHaveBeenCalledWith("/users/42/diet-allergies", {
        diet: "omnivore",
        allergies: ["gluten"],
      });
    });
  });

  it("should show success snackbar on success", async () => {
    (api.put as jest.Mock).mockResolvedValue({});

    const { result } = renderHook(() => useUpdateDietAllergies(), {
      wrapper: createWrapper(),
    });

    await act(async () => {
      result.current.mutate();
    });

    await waitFor(() => {
      expect(mockShowUpdateSuccess).toHaveBeenCalledTimes(1);
    });
  });
});
