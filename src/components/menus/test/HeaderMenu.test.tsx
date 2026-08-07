import { render, fireEvent } from "@testing-library/react-native";
import { HeaderMenu } from "../HeaderMenu";

const t = (key: string) => key;

jest.mock("react-i18next");
jest.mock("@expo/vector-icons");

const defaultProps = {
  onOpenFilterModal: jest.fn(),
  onOpenRegenerateModal: jest.fn(),
};

const renderHeader = (props = {}) =>
  render(<HeaderMenu {...defaultProps} {...props} />);

beforeEach(() => jest.clearAllMocks());

describe("HeaderMenu - display", () => {
  it("should display the week title", () => {
    const { getByText } = renderHeader();
    expect(getByText(t("menus.weekTitle"))).toBeOnTheScreen();
  });

  it("should display the week subtitle", () => {
    const { getByText } = renderHeader();
    expect(getByText(t("menus.weekSubtitle"))).toBeOnTheScreen();
  });

  it("should display the filter and regenerate buttons", () => {
    const { getByLabelText } = renderHeader();
    expect(getByLabelText(t("menus.updateDietAllergies"))).toBeOnTheScreen();
    expect(getByLabelText(t("menus.regenerate"))).toBeOnTheScreen();
  });
});

describe("HeaderMenu - actions", () => {
  it("should call onOpenFilterModal when pressing the filter button", () => {
    const onOpenFilterModal = jest.fn();
    const { getByLabelText } = renderHeader({ onOpenFilterModal });
    fireEvent.press(getByLabelText(t("menus.updateDietAllergies")));
    expect(onOpenFilterModal).toHaveBeenCalled();
  });

  it("should call onOpenRegenerateModal when pressing the regenerate button", () => {
    const onOpenRegenerateModal = jest.fn();
    const { getByLabelText } = renderHeader({ onOpenRegenerateModal });
    fireEvent.press(getByLabelText(t("menus.regenerate")));
    expect(onOpenRegenerateModal).toHaveBeenCalled();
  });
});
