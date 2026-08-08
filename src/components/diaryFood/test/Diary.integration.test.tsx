/**
 * Tests d'intégration — Diary (journal alimentaire)
 * Couches réelles : useDiaryDateNavigation, useDiaryEntries, useAddToDiary, useDeleteMeal,
 *                   useFormMealModal, HeaderDiary, DateListDiary, ListDiary, CardDiary,
 *                   FormMealModal, DeleteMealModal
 * Couches mockées  : api (réseau), react-native-toast-message, DatePicker, MealPhotoField,
 *                   DropdownMenu, icônes
 */
import { render, fireEvent, waitFor } from "@testing-library/react-native";
import { createElement, type ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  DatePickerStub as mockDatePickerStub,
  DropdownMenuStub as mockDropdownMenuStub,
  MealPhotoFieldStub as mockMealPhotoFieldStub,
} from "./stubs/formStubs";
import { Diary } from "../Diary";
import { AuthContext } from "../../../contexts/AuthContext";
import { api } from "../../../../lib/axios";
import { type DiaryEntry } from "../../../types/diary";
import * as toFilePartModule from "../../../utils/diary/toFilePart";

jest.mock("../../../../lib/axios", () => ({
  api: { get: jest.fn(), post: jest.fn(), patch: jest.fn(), delete: jest.fn() },
}));

jest.mock("react-native-toast-message", () => ({
  __esModule: true,
  default: { show: jest.fn() },
}));

jest.mock("@expo/vector-icons");
jest.mock("@expo/vector-icons/Entypo", () => ({
  __esModule: true,
  default: () => null,
}));
jest.mock("@expo/vector-icons/MaterialIcons", () => ({
  __esModule: true,
  default: () => null,
}));

jest.mock("../../shared/DatePicker", () => ({
  __esModule: true,
  default: mockDatePickerStub,
}));
jest.mock("../MealPhotoField", () => ({
  __esModule: true,
  default: mockMealPhotoFieldStub,
}));
jest.mock("../../shared/DropdownMenu", () => ({
  DropdownMenu: mockDropdownMenuStub,
}));

const renderDiary = () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });
  const wrapper = (children: ReactNode) =>
    createElement(QueryClientProvider, { client: queryClient }, children);
  return render(
    wrapper(
      <AuthContext.Provider
        value={{
          isAuthenticated: true,
          isLoading: false,
          user: { id: "1", username: "testuser", email: "test@test.com" },
          login: jest.fn(),
          logout: jest.fn(),
          updateUser: jest.fn(),
        }}
      >
        <Diary />
      </AuthContext.Provider>,
    ),
  );
};

beforeEach(() => jest.clearAllMocks());

describe("Diary - intégration", () => {
  it("should add a meal and display it in the list after confirming", async () => {
    let entries: DiaryEntry[] = [];
    const added: DiaryEntry = {
      id: 100,
      date: "2026-07-26",
      mealType: "lunch",
      description: "Poulet test",
      photos: [],
      fromMenu: false,
      analysis: null,
    };
    (api.get as jest.Mock).mockImplementation(() =>
      Promise.resolve({ data: entries }),
    );
    (api.post as jest.Mock).mockImplementation(() => {
      entries = [added];
      return Promise.resolve({ data: added });
    });

    const { getByText, getAllByLabelText, getByPlaceholderText } = renderDiary();

    await waitFor(() =>
      expect(getAllByLabelText("diary.addMeal").length).toBeGreaterThan(0),
    );

    fireEvent.press(getAllByLabelText("diary.addMeal")[0]);
    fireEvent.changeText(
      getByPlaceholderText("diary.mealDescriptionPlaceholder"),
      "Poulet test",
    );
    fireEvent.press(getByText("profil.confirm"));

    await waitFor(() => {
      expect(api.post).toHaveBeenCalled();
      expect(getByText("Poulet test")).toBeOnTheScreen();
    });
  });

  it("should edit a meal's description, type, date and photo and send them, then show the result", async () => {
    let entries: DiaryEntry[] = [
      {
        id: 200,
        date: "2026-07-26",
        mealType: "dinner",
        description: "Poulet existant",
        photos: [],
        fromMenu: false,
        analysis: null,
      },
    ];
    const updated: DiaryEntry = {
      id: 200,
      date: "2026-08-15",
      mealType: "breakfast",
      description: "Poulet modifié",
      photos: ["https://cloud/new.jpg"],
      fromMenu: false,
      analysis: null,
    };
    (api.get as jest.Mock).mockImplementation(() =>
      Promise.resolve({ data: entries }),
    );
    (api.patch as jest.Mock).mockImplementation(() => {
      entries = [updated];
      return Promise.resolve({ data: updated });
    });

    const {
      getByText,
      getByLabelText,
      getByPlaceholderText,
      getByTestId,
      queryByText,
    } = renderDiary();

    const toFilePartSpy = jest.spyOn(toFilePartModule, "toFilePart");

    await waitFor(() =>
      expect(getByText("Poulet existant")).toBeOnTheScreen(),
    );

    fireEvent.press(getByLabelText("diary.edit"));
    fireEvent.changeText(
      getByPlaceholderText("diary.mealDescriptionPlaceholder"),
      "Poulet modifié",
    );
    fireEvent.press(getByTestId("stub-mealtype"));
    fireEvent.press(getByTestId("stub-date"));
    fireEvent.press(getByTestId("stub-photo"));
    fireEvent.press(getByText("profil.confirm"));

    await waitFor(() => expect(api.patch).toHaveBeenCalled());

    const call = (api.patch as jest.Mock).mock.calls[0];
    const form = call[1] as FormData;

    expect(call[0]).toBe("/diary-food/200");
    expect(form.get("description")).toBe("Poulet modifié");
    expect(form.get("mealType")).toBe("breakfast");
    expect(form.get("date")).toBe("2026-08-15");
    expect(toFilePartSpy).toHaveBeenCalledWith("file:///new-photo.jpg", 0);

    await waitFor(() => {
      expect(getByText("Poulet modifié")).toBeOnTheScreen();
      expect(queryByText("Poulet existant")).toBeNull();
    });
  });

  it("should delete a meal and remove it from the list after confirming", async () => {
    let entries: DiaryEntry[] = [
      {
        id: 200,
        date: "2026-07-26",
        mealType: "dinner",
        description: "Poulet existant",
        photos: [],
        fromMenu: false,
        analysis: null,
      },
    ];
    (api.get as jest.Mock).mockImplementation(() =>
      Promise.resolve({ data: entries }),
    );
    (api.delete as jest.Mock).mockImplementation(() => {
      entries = [];
      return Promise.resolve(undefined);
    });

    const { getByText, getByLabelText, queryByText } = renderDiary();

    await waitFor(() =>
      expect(getByText("Poulet existant")).toBeOnTheScreen(),
    );

    fireEvent.press(getByLabelText("diary.delete"));
    fireEvent.press(getByText("profil.confirm"));

    await waitFor(() => {
      expect(api.delete).toHaveBeenCalledWith("/diary-food/200");
      expect(queryByText("Poulet existant")).toBeNull();
    });
  });
});
