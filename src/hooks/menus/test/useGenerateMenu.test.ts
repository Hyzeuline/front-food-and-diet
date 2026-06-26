import React from "react";
import { renderHook, act, waitFor } from "@testing-library/react-native";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useGenerateMenu } from "../useGenerateMenu";
import { api } from "../../../../lib/axios";
import { router } from "expo-router";
import { AuthContext } from "../../../contexts/AuthContext";
import { DietAllergiesContext } from "../../../contexts/DietAllergiesContext";
import { MenuContext } from "../../../contexts/MenuContext";

jest.mock("../../../../lib/axios", () => ({
  api: { put: jest.fn(), get: jest.fn() },
}));

jest.mock("expo-router", () => ({
  router: { navigate: jest.fn() },
}));

const mockSetMenu = jest.fn();

const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: { mutations: { retry: false } },
  });
  return ({ children }: { children: React.ReactNode }) =>
    React.createElement(
      QueryClientProvider,
      { client: queryClient },
      React.createElement(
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
        React.createElement(
          DietAllergiesContext.Provider,
          {
            value: {
              diet: "omnivore",
              allergies: ["gluten"],
              setDiet: jest.fn(),
              setAllergies: jest.fn(),
            },
          },
          React.createElement(
            MenuContext.Provider,
            { value: { menu: null, setMenu: mockSetMenu } },
            children,
          ),
        ),
      ),
    );
};

beforeEach(() => jest.clearAllMocks());

describe("useGenerateMenu", () => {
  it("should call api.put with user id, diet and allergies", async () => {
    (api.put as jest.Mock).mockResolvedValue({});
    (api.get as jest.Mock).mockResolvedValue({ data: [] });

    const { result } = renderHook(() => useGenerateMenu(), {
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

  it("should call setMenu and navigate to /menu/list on success", async () => {
    const mockMenu = [{ day: 1 }];
    (api.put as jest.Mock).mockResolvedValue({});
    (api.get as jest.Mock).mockResolvedValue({ data: mockMenu });

    const { result } = renderHook(() => useGenerateMenu(), {
      wrapper: createWrapper(),
    });

    await act(async () => {
      result.current.mutate();
    });

    await waitFor(() => {
      expect(mockSetMenu).toHaveBeenCalledWith(mockMenu);
      expect(router.navigate).toHaveBeenCalledWith("/menu/list");
    });
  });
});
