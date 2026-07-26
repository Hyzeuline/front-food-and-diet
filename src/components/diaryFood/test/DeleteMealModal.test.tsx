import { render, fireEvent } from "@testing-library/react-native";
import DeleteMealModal from "../DeleteMealModal";

jest.mock("react-i18next");
jest.mock("@expo/vector-icons");

describe("DeleteMealModal", () => {
  it("should display the confirmation text when visible", () => {
    const { getByText } = render(
      <DeleteMealModal
        isVisible
        onCancel={jest.fn()}
        onConfirm={jest.fn()}
      />,
    );
    expect(getByText("diary.deleteMealConfirm")).toBeOnTheScreen();
  });

  it("should call onConfirm and onCancel", () => {
    const onConfirm = jest.fn();
    const onCancel = jest.fn();
    const { getByText } = render(
      <DeleteMealModal isVisible onCancel={onCancel} onConfirm={onConfirm} />,
    );
    fireEvent.press(getByText("profil.confirm"));
    expect(onConfirm).toHaveBeenCalled();
    fireEvent.press(getByText("profil.cancel"));
    expect(onCancel).toHaveBeenCalled();
  });

  it("should not render its content when hidden", () => {
    const { queryByText } = render(
      <DeleteMealModal
        isVisible={false}
        onCancel={jest.fn()}
        onConfirm={jest.fn()}
      />,
    );
    expect(queryByText("diary.deleteMealConfirm")).toBeNull();
  });
});
