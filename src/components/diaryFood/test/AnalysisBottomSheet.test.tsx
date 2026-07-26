import { render, fireEvent } from "@testing-library/react-native";
import AnalysisBottomSheet from "../AnalysisBottomSheet";

jest.mock("react-i18next");
jest.mock("@expo/vector-icons");

const analysis = "Résumé du repas\n- Protéines OK\n- Trop de sucre";

describe("AnalysisBottomSheet", () => {
  it("should render the title and the parsed analysis lines", () => {
    const { getByText } = render(
      <AnalysisBottomSheet isVisible analysis={analysis} onClose={jest.fn()} />,
    );
    expect(getByText("diary.analysisTitle")).toBeOnTheScreen();
    expect(getByText("Résumé du repas")).toBeOnTheScreen();
    expect(getByText("Protéines OK")).toBeOnTheScreen();
    expect(getByText("Trop de sucre")).toBeOnTheScreen();
  });

  it("should call onClose when pressing the close button", () => {
    const onClose = jest.fn();
    const { getByTestId } = render(
      <AnalysisBottomSheet isVisible analysis={analysis} onClose={onClose} />,
    );
    fireEvent.press(getByTestId("close-analysis"));
    expect(onClose).toHaveBeenCalled();
  });

  it("should not render its content when hidden", () => {
    const { queryByText } = render(
      <AnalysisBottomSheet
        isVisible={false}
        analysis={analysis}
        onClose={jest.fn()}
      />,
    );
    expect(queryByText("diary.analysisTitle")).toBeNull();
  });
});
