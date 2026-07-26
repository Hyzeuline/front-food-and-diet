import { renderHook, act } from "@testing-library/react-native";
import { useDiaryDateNavigation } from "../useDiaryDateNavigation";
import { toLocalDateString } from "../../../utils/formatDate";

let swipe: { onSwipeLeft: () => void; onSwipeRight: () => void };

jest.mock("../../shared/useHorizontalSwipe", () => ({
  useHorizontalSwipe: (params: {
    onSwipeLeft: () => void;
    onSwipeRight: () => void;
  }) => {
    swipe = params;
    return { panHandlers: {} };
  },
}));

const addDays = (date: Date, delta: number) => {
  const d = new Date(date);
  d.setDate(d.getDate() + delta);
  return d;
};

describe("useDiaryDateNavigation", () => {
  it("should expose a full week of 7 days", () => {
    const { result } = renderHook(() => useDiaryDateNavigation("fr"));
    expect(result.current.days).toHaveLength(7);
  });

  it("should mark the selected date as selected", () => {
    const { result } = renderHook(() => useDiaryDateNavigation("fr"));
    expect(result.current.isSelected(result.current.selectedDate)).toBe(true);
    expect(result.current.isSelected(addDays(result.current.selectedDate, 1))).toBe(
      false,
    );
  });

  it("should select the next day on swipe left", () => {
    const { result } = renderHook(() => useDiaryDateNavigation("fr"));
    const before = result.current.selectedDate;
    act(() => swipe.onSwipeLeft());
    expect(toLocalDateString(result.current.selectedDate)).toBe(
      toLocalDateString(addDays(before, 1)),
    );
  });

  it("should select the previous day on swipe right", () => {
    const { result } = renderHook(() => useDiaryDateNavigation("fr"));
    const before = result.current.selectedDate;
    act(() => swipe.onSwipeRight());
    expect(toLocalDateString(result.current.selectedDate)).toBe(
      toLocalDateString(addDays(before, -1)),
    );
  });

  it("should keep the selected day inside the displayed week after crossing a boundary", () => {
    const { result } = renderHook(() => useDiaryDateNavigation("fr"));
    act(() => {
      for (let i = 0; i < 10; i++) swipe.onSwipeLeft();
    });
    const selected = toLocalDateString(result.current.selectedDate);
    const isInWeek = result.current.days.some(
      day => toLocalDateString(day.date) === selected,
    );
    expect(isInWeek).toBe(true);
  });

  it("should update the selected date via selectDate", () => {
    const { result } = renderHook(() => useDiaryDateNavigation("fr"));
    const target = addDays(result.current.selectedDate, 3);
    act(() => result.current.selectDate(target));
    expect(toLocalDateString(result.current.selectedDate)).toBe(
      toLocalDateString(target),
    );
  });
});
