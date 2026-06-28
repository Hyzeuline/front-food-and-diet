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
    const { getByText } = renderHeader();
    expect(getByText(t("menus.updateDietAllergies"))).toBeOnTheScreen();
    expect(getByText(t("menus.regenerate"))).toBeOnTheScreen();
  });
});

describe("HeaderMenu - actions", () => {
  it("should call onOpenFilterModal when pressing the filter button", () => {
    const onOpenFilterModal = jest.fn();
    const { getByText } = renderHeader({ onOpenFilterModal });
    fireEvent.press(getByText(t("menus.updateDietAllergies")));
    expect(onOpenFilterModal).toHaveBeenCalled();
  });

  it("should call onOpenRegenerateModal when pressing the regenerate button", () => {
    const onOpenRegenerateModal = jest.fn();
    const { getByText } = renderHeader({ onOpenRegenerateModal });
    fireEvent.press(getByText(t("menus.regenerate")));
    expect(onOpenRegenerateModal).toHaveBeenCalled();
  });
});
