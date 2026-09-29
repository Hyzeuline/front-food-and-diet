import { createElement, type ReactNode } from "react";
import { renderHook, act, waitFor } from "@testing-library/react-native";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useDiaryModal } from "../useDiaryModal";
import { api } from "../../../../lib/axios";

jest.mock("../../../../lib/axios", () => ({ api: { post: jest.fn() } }));
jest.mock("../../diaryFood/useSnackBarDiary", () => ({
  useSnackBarDiary: () => ({ showAddSuccess: jest.fn(), showAddError: jest.fn() }),
}));

const makeDish = (titleFr: string) => ({
  id: 1, titleFr, titleEn: titleFr, imageUrl: "https://img.com/photo.jpg", recipeId: null,
});

const mockDay = {
  day: 0,
  date: "2026-06-25",
  breakfast: { meal: makeDish("Pain complet"), fruit: makeDish("Banane") },
  lunch: { maindish: makeDish("Poulet rôti"), garniture: makeDish("Riz"), starter: null, dessert: null },
  dinner: { maindish: makeDish("Saumon"), garniture: null, starter: null, dessert: null },
};

const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: { mutations: { retry: false } },
  });
  return ({ children }: { children: ReactNode }) =>
    createElement(QueryClientProvider, { client: queryClient }, children);
};

beforeEach(() => jest.clearAllMocks());

describe("useDiaryModal", () => {
  it("should be hidden by default", () => {
    const { result } = renderHook(() => useDiaryModal("fr"), {
      wrapper: createWrapper(),
    });

    expect(result.current.isVisible).toBe(false);
  });

  it("should open with mealType lunch", () => {
    const { result } = renderHook(() => useDiaryModal("fr"), {
      wrapper: createWrapper(),
    });

    act(() => result.current.open("lunch", mockDay));

    expect(result.current.isVisible).toBe(true);
    expect(result.current.mealType).toBe("lunch");
  });

  it("should open with mealType breakfast", () => {
    const { result } = renderHook(() => useDiaryModal("fr"), {
      wrapper: createWrapper(),
    });

    act(() => result.current.open("breakfast", mockDay));

    expect(result.current.isVisible).toBe(true);
    expect(result.current.mealType).toBe("breakfast");
  });

  it("should open with mealType dinner", () => {
    const { result } = renderHook(() => useDiaryModal("fr"), {
      wrapper: createWrapper(),
    });

    act(() => result.current.open("dinner", mockDay));

    expect(result.current.isVisible).toBe(true);
    expect(result.current.mealType).toBe("dinner");
  });

  it("should close the modal", () => {
    const { result } = renderHook(() => useDiaryModal("fr"), {
      wrapper: createWrapper(),
    });

    act(() => result.current.open("lunch", mockDay));
    act(() => result.current.close());

    expect(result.current.isVisible).toBe(false);
  });

  it("should POST to /diary-food on confirm", async () => {
    (api.post as jest.Mock).mockResolvedValue({ data: {} });

    const { result } = renderHook(() => useDiaryModal("fr"), {
      wrapper: createWrapper(),
    });

    act(() => result.current.open("lunch", mockDay));

    await act(async () => {
      result.current.confirm();
    });

    await waitFor(() => {
      expect(api.post).toHaveBeenCalledWith(
        "/diary-food",
        expect.anything(),
        expect.anything(),
      );
    });
  });
});
