import { render } from "@testing-library/react-native";
import { createElement, type ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ListDiary } from "../ListDiary";
import { type DiaryEntry } from "../../../types/diary";

jest.mock("react-i18next");
jest.mock("@expo/vector-icons");
jest.mock("@expo/vector-icons/MaterialIcons", () => ({
  __esModule: true,
  default: () => null,
}));
jest.mock("@expo/vector-icons/Entypo", () => ({
  __esModule: true,
  default: () => null,
}));

const makeEntry = (
  id: number,
  mealType: DiaryEntry["mealType"],
): DiaryEntry => ({
  id,
  date: "2026-07-26",
  mealType,
  description: null,
  photos: [],
  fromMenu: false,
  analysis: null,
});

const renderList = (entries: DiaryEntry[] | undefined) => {
  const queryClient = new QueryClient();
  const wrapper = (children: ReactNode) =>
    createElement(QueryClientProvider, { client: queryClient }, children);
  return render(
    wrapper(
      <ListDiary
        entries={entries}
        panHandlers={{} as never}
        onAddMeal={jest.fn()}
        onEdit={jest.fn()}
        onDelete={jest.fn()}
      />,
    ),
  );
};

describe("ListDiary", () => {
  it("should render the empty state when entries is an empty array", () => {
    const { getByText } = renderList([]);
    expect(getByText("diary.emptyState")).toBeOnTheScreen();
  });

  it("should render the empty state when entries is undefined", () => {
    const { getByText } = renderList(undefined);
    expect(getByText("diary.emptyState")).toBeOnTheScreen();
  });

  it("should render one card per entry", () => {
    const { getByText, queryByText } = renderList([
      makeEntry(1, "lunch"),
      makeEntry(2, "dinner"),
    ]);
    expect(getByText("menus.lunch")).toBeOnTheScreen();
    expect(getByText("menus.dinner")).toBeOnTheScreen();
    expect(queryByText("diary.emptyState")).toBeNull();
  });
});
