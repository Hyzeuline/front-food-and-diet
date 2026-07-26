import { render, fireEvent } from "@testing-library/react-native";
import { CardDiary } from "../CardDiary";
import { type DiaryEntry } from "../../../types/diary";

jest.mock("react-i18next");
jest.mock("@expo/vector-icons");

const mockAnalyzeMeal = jest.fn();
let mockIsAnalyzing = false;

jest.mock("../../../hooks/diaryFood/useAnalyzeMeal", () => ({
  useAnalyzeMeal: () => ({ mutate: mockAnalyzeMeal, isPending: mockIsAnalyzing }),
}));

jest.mock("../AnalysisBottomSheet", () => ({
  __esModule: true,
  default: () => null,
}));

const base: DiaryEntry = {
  id: 9,
  date: "2026-07-26",
  mealType: "lunch",
  description: "salade composée",
  photos: [],
  analysis: null,
};

beforeEach(() => {
  jest.clearAllMocks();
  mockIsAnalyzing = false;
});

describe("CardDiary", () => {
  it("should display the meal title and the description", () => {
    const { getByText } = render(
      <CardDiary entry={base} onEdit={jest.fn()} onDelete={jest.fn()} />,
    );
    expect(getByText("menus.lunch")).toBeOnTheScreen();
    expect(getByText("salade composée")).toBeOnTheScreen();
  });

  it("should call onEdit and onDelete via the action buttons", () => {
    const onEdit = jest.fn();
    const onDelete = jest.fn();
    const { getByLabelText } = render(
      <CardDiary entry={base} onEdit={onEdit} onDelete={onDelete} />,
    );
    fireEvent.press(getByLabelText("diary.edit"));
    expect(onEdit).toHaveBeenCalledWith(base);
    fireEvent.press(getByLabelText("diary.delete"));
    expect(onDelete).toHaveBeenCalledWith(base);
  });

  it("should trigger the analysis with the entry id", () => {
    const { getByText } = render(
      <CardDiary entry={base} onEdit={jest.fn()} onDelete={jest.fn()} />,
    );
    fireEvent.press(getByText("diary.analyzeMeal"));
    expect(mockAnalyzeMeal).toHaveBeenCalledWith(base.id);
  });

  it("should show view-analysis and hide edit/analyze once analysed", () => {
    const analysed: DiaryEntry = { ...base, analysis: "Repas équilibré" };
    const { getByText, queryByText, queryByLabelText } = render(
      <CardDiary entry={analysed} onEdit={jest.fn()} onDelete={jest.fn()} />,
    );
    expect(getByText("diary.viewAnalysis")).toBeOnTheScreen();
    expect(queryByText("diary.analyzeMeal")).toBeNull();
    expect(queryByLabelText("diary.edit")).toBeNull();
  });
});

describe("CardDiary - analysis button label", () => {
  it("should display the 'analyze' label when there is no analysis", () => {
    const { getByText, queryByText } = render(
      <CardDiary
        entry={{ ...base, analysis: null }}
        onEdit={jest.fn()}
        onDelete={jest.fn()}
      />,
    );
    expect(getByText("diary.analyzeMeal")).toBeOnTheScreen();
    expect(queryByText("diary.viewAnalysis")).toBeNull();
  });

  it("should display the 'view analysis' label when an analysis is present", () => {
    const { getByText, queryByText } = render(
      <CardDiary
        entry={{ ...base, analysis: "Repas équilibré" }}
        onEdit={jest.fn()}
        onDelete={jest.fn()}
      />,
    );
    expect(getByText("diary.viewAnalysis")).toBeOnTheScreen();
    expect(queryByText("diary.analyzeMeal")).toBeNull();
  });
});
