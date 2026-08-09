import type { ReactNode } from "react";
import { renderHook, act } from "@testing-library/react-native";
import { router } from "expo-router";
import { useReconsent } from "../useReconsent";
import { AuthContext, type TAuthContext } from "../../../contexts/AuthContext";
import { CURRENT_CGU_VERSION } from "../../../../constants/legal";

const mockMutate = jest.fn();
const mockLogout = jest.fn();

let mockAccept: {
  mutate: jest.Mock;
  isPending: boolean;
  error: Error | null;
};

jest.mock("../useAcceptConsent", () => ({
  useAcceptConsent: () => mockAccept,
}));

jest.mock("expo-router", () => ({
  router: { navigate: jest.fn() },
}));

const baseCtx: TAuthContext = {
  isAuthenticated: true,
  isLoading: false,
  user: { username: "john", email: "john@test.com", id: "user-1" },
  login: async () => {},
  logout: mockLogout,
  updateUser: () => {},
};

const createWrapper =
  (ctx: Partial<TAuthContext> = {}) =>
  ({ children }: { children: ReactNode }) => (
    <AuthContext.Provider value={{ ...baseCtx, ...ctx }}>
      {children}
    </AuthContext.Provider>
  );

beforeEach(() => {
  jest.clearAllMocks();
  mockAccept = { mutate: mockMutate, isPending: false, error: null };
});

describe("useReconsent", () => {
  it("should be hidden initially and open with open()", () => {
    const { result } = renderHook(() => useReconsent(), {
      wrapper: createWrapper(),
    });
    expect(result.current.isVisible).toBe(false);
    act(() => result.current.open());
    expect(result.current.isVisible).toBe(true);
  });

  it("should call acceptConsent.mutate with the current CGU version and consent", () => {
    const { result } = renderHook(() => useReconsent(), {
      wrapper: createWrapper(),
    });
    act(() => result.current.onAccept(true));
    expect(mockMutate).toHaveBeenCalledTimes(1);
    expect(mockMutate.mock.calls[0][0]).toEqual({
      userId: "user-1",
      cguVersion: CURRENT_CGU_VERSION,
      consentHealthData: true,
    });
  });

  it("should close the modal and navigate to /home on accept success", () => {
    mockMutate.mockImplementation((_payload, handlers) =>
      handlers.onSuccess(),
    );
    const { result } = renderHook(() => useReconsent(), {
      wrapper: createWrapper(),
    });
    act(() => result.current.open());
    act(() => result.current.onAccept(false));
    expect(result.current.isVisible).toBe(false);
    expect(router.navigate).toHaveBeenCalledWith("/home");
  });

  it("should sign out instead of mutating when the user has no id", () => {
    const { result } = renderHook(() => useReconsent(), {
      wrapper: createWrapper({ user: null }),
    });
    act(() => result.current.onAccept(true));
    expect(mockMutate).not.toHaveBeenCalled();
    expect(mockLogout).toHaveBeenCalledTimes(1);
  });

  it("should close the modal and logout on refuse", async () => {
    const { result } = renderHook(() => useReconsent(), {
      wrapper: createWrapper(),
    });
    act(() => result.current.open());
    await act(async () => {
      await result.current.onRefuse();
    });
    expect(result.current.isVisible).toBe(false);
    expect(mockLogout).toHaveBeenCalledTimes(1);
    expect(router.navigate).not.toHaveBeenCalled();
  });

  it("should expose the mutation error message and pending state", () => {
    mockAccept = {
      mutate: mockMutate,
      isPending: true,
      error: new Error("Boom"),
    };
    const { result } = renderHook(() => useReconsent(), {
      wrapper: createWrapper(),
    });
    expect(result.current.isPending).toBe(true);
    expect(result.current.errorMessage).toBe("Boom");
  });
});
