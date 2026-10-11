import { render, fireEvent } from "@testing-library/react-native";
import FormMealModal from "../FormMealModal";

jest.mock("react-i18next");
jest.mock("@expo/vector-icons");

jest.mock("../../shared/DatePicker", () => ({
  __esModule: true,
  default: () => null,
}));
jest.mock("../../shared/DropdownMenu", () => ({ DropdownMenu: () => null }));
jest.mock("../MealPhotoField", () => ({ __esModule: true, default: () => null }));

const defaultProps = {
  isVisible: true,
  isEditing: false,
  date: new Date("2026-07-26"),
  onDateChange: jest.fn(),
  mealType: "lunch",
  onMealTypeChange: jest.fn(),
  description: "",
  onDescriptionChange: jest.fn(),
  photos: [],
  onAddPhotos: jest.fn(),
  onRemovePhoto: jest.fn(),
  onCancel: jest.fn(),
  onConfirm: jest.fn(),
  isPending: false,
  errorMessage: null,
};

const renderModal = (props = {}) =>
  render(<FormMealModal {...defaultProps} {...props} />);

beforeEach(() => jest.clearAllMocks());

describe("FormMealModal", () => {
  it("should show the create title in add mode", () => {
    const { getByText } = renderModal();
    expect(getByText("diary.createMealTitle")).toBeOnTheScreen();
  });

  it("should show the edit title in edit mode", () => {
    const { getByText } = renderModal({ isEditing: true });
    expect(getByText("diary.editMealTitle")).toBeOnTheScreen();
  });

  it("should display the error message when provided", () => {
    const { getByText } = renderModal({ errorMessage: "Oups" });
    expect(getByText("Oups")).toBeOnTheScreen();
  });

  it("should call onConfirm and onCancel", () => {
    const onConfirm = jest.fn();
    const onCancel = jest.fn();
    const { getByText } = renderModal({ onConfirm, onCancel });
    fireEvent.press(getByText("profil.confirm"));
    expect(onConfirm).toHaveBeenCalled();
    fireEvent.press(getByText("profil.cancel"));
    expect(onCancel).toHaveBeenCalled();
  });

  it("should not confirm while pending", () => {
    const onConfirm = jest.fn();
    const { getByText } = renderModal({ isPending: true, onConfirm });
    fireEvent.press(getByText("profil.confirm"));
    expect(onConfirm).not.toHaveBeenCalled();
  });
});
