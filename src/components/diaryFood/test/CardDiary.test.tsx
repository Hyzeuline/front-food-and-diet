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

const base: DiaryEntry = {
  id: 9,
  date: "2026-07-26",
  mealType: "lunch",
  description: "salade composée",
  photos: [],
  fromMenu: false,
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

  it("should reveal the analysis via the accordion and hide edit/analyze once analysed", () => {
    const analysed: DiaryEntry = { ...base, analysis: { score: 4, advices: ["Repas équilibré"] } };
    const { getByText, queryByText, queryByLabelText, getByLabelText } = render(
      <CardDiary entry={analysed} onEdit={jest.fn()} onDelete={jest.fn()} />,
    );
    expect(getByText("diary.advices")).toBeOnTheScreen();
    expect(queryByText("Repas équilibré")).toBeNull();
    fireEvent.press(getByLabelText("diary.advices"));
    expect(getByText("Repas équilibré")).toBeOnTheScreen();
    expect(queryByText("diary.analyzeMeal")).toBeNull();
    expect(queryByLabelText("diary.edit")).toBeNull();
  });
});

describe("CardDiary - score badge", () => {
  it("should display the good badge when score >= 4", () => {
    const { getByText } = render(
      <CardDiary
        entry={{ ...base, analysis: { score: 5, advices: [] } }}
        onEdit={jest.fn()}
        onDelete={jest.fn()}
      />,
    );
    expect(getByText("home.balanceGood")).toBeOnTheScreen();
  });

  it("should display the medium badge when score is between 2.5 and 4", () => {
    const { getByText } = render(
      <CardDiary
        entry={{ ...base, analysis: { score: 3, advices: [] } }}
        onEdit={jest.fn()}
        onDelete={jest.fn()}
      />,
    );
    expect(getByText("home.balanceMedium")).toBeOnTheScreen();
  });

  it("should display the bad badge when score < 2.5", () => {
    const { getByText } = render(
      <CardDiary
        entry={{ ...base, analysis: { score: 1, advices: [] } }}
        onEdit={jest.fn()}
        onDelete={jest.fn()}
      />,
    );
    expect(getByText("home.balanceBad")).toBeOnTheScreen();
  });

  it("should not display a badge when there is no analysis", () => {
    const { queryByText } = render(
      <CardDiary entry={base} onEdit={jest.fn()} onDelete={jest.fn()} />,
    );
    expect(queryByText("home.balanceGood")).toBeNull();
    expect(queryByText("home.balanceMedium")).toBeNull();
    expect(queryByText("home.balanceBad")).toBeNull();
  });
});

describe("CardDiary - analysis button label", () => {
  it("should display the 'analyze' label when there is no analysis", () => {
    const { getByText } = render(
      <CardDiary
        entry={{ ...base, analysis: null }}
        onEdit={jest.fn()}
        onDelete={jest.fn()}
      />,
    );
    expect(getByText("diary.analyzeMeal")).toBeOnTheScreen();
  });

  it("should display the analysis accordion header when an analysis is present", () => {
    const { getByText, queryByText, getByLabelText } = render(
      <CardDiary
        entry={{ ...base, analysis: { score: 4, advices: ["Repas équilibré"] } }}
        onEdit={jest.fn()}
        onDelete={jest.fn()}
      />,
    );
    expect(getByText("diary.advices")).toBeOnTheScreen();
    expect(queryByText("diary.analyzeMeal")).toBeNull();
    fireEvent.press(getByLabelText("diary.advices"));
    expect(getByText("Repas équilibré")).toBeOnTheScreen();
  });
});

describe("CardDiary - analysis failure", () => {
  it("should display the failure banner and hide the advices accordion and analyze button when score is null", () => {
    const { getByText, queryByText } = render(
      <CardDiary
        entry={{ ...base, analysis: { score: null, advices: [] } }}
        onEdit={jest.fn()}
        onDelete={jest.fn()}
      />,
    );
    expect(getByText("diary.analysisFailed")).toBeOnTheScreen();
    expect(queryByText("diary.advices")).toBeNull();
    expect(queryByText("diary.analyzeMeal")).toBeNull();
  });
});
