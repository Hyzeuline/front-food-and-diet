import { render, fireEvent } from "@testing-library/react-native";
import { DateListDiary } from "../DateListDiary";
import { type DiaryDay } from "../../../hooks/diaryFood/useDiaryDateNavigation";

jest.mock("react-i18next");

const days: DiaryDay[] = [
  { id: 1, day: "lun.", number: 20, month: "juil.", date: new Date(2026, 6, 20) },
  { id: 2, day: "mar.", number: 21, month: "juil.", date: new Date(2026, 6, 21) },
];

const defaultProps = {
  days,
  selectedDate: new Date(2026, 6, 20),
  isSelected: (date: Date) => date.getDate() === 20,
  onSelect: jest.fn(),
  panHandlers: {},
};

const renderDateList = (props = {}) =>
  render(<DateListDiary {...defaultProps} {...props} />);

beforeEach(() => jest.clearAllMocks());

describe("DateListDiary - display", () => {
  it("should display the capitalized month and year of the selected date", () => {
    const { getByText } = renderDateList();
    expect(getByText("Juillet 2026")).toBeOnTheScreen();
  });

  it("should display every day of the week", () => {
    const { getByText } = renderDateList();
    expect(getByText("lun.")).toBeOnTheScreen();
    expect(getByText("mar.")).toBeOnTheScreen();
  });
});

describe("DateListDiary - actions", () => {
  it("should call onSelect with the pressed date", () => {
    const onSelect = jest.fn();
    const { getByText } = renderDateList({ onSelect });
    fireEvent.press(getByText("mar."));
    expect(onSelect).toHaveBeenCalledWith(days[1].date);
  });
});
