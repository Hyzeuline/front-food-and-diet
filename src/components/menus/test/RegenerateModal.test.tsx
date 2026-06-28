import { render, fireEvent } from "@testing-library/react-native";
import { RegenerateModal } from "../RegenerateModal";
import { useGenerateMenu } from "../../../hooks/menus/useGenerateMenu";

const t = (key: string) => key;
const mockGenerateMenu = jest.fn();

jest.mock("../../../hooks/menus/useGenerateMenu", () => ({
  useGenerateMenu: jest.fn(),
}));

jest.mock("react-i18next");

const renderModal = (isVisible: boolean, onCancel = jest.fn()) =>
  render(<RegenerateModal isVisible={isVisible} onCancel={onCancel} />);

beforeEach(() => {
  jest.clearAllMocks();
  (useGenerateMenu as jest.Mock).mockReturnValue({
    mutate: mockGenerateMenu,
    isPending: false,
  });
});

describe("RegenerateModal - visibility", () => {
  it("should not be visible when isVisible is false", () => {
    const { queryByText } = renderModal(false);
    expect(queryByText(t("menus.regenerateTitle"))).toBeNull();
  });

  it("should be visible and show the title when isVisible is true", () => {
    const { getByText } = renderModal(true);
    expect(getByText(t("menus.regenerateTitle"))).toBeOnTheScreen();
  });

  it("should display the regenerate warning text", () => {
    const { getByText } = renderModal(true);
    expect(getByText(t("menus.regenerateWarning"))).toBeOnTheScreen();
  });
});

describe("RegenerateModal - actions", () => {
  it("should call onCancel when pressing the cancel button", () => {
    const onCancel = jest.fn();
    const { getByText } = renderModal(true, onCancel);
    fireEvent.press(getByText(t("profil.cancel")));
    expect(onCancel).toHaveBeenCalled();
  });

  it("should call generateMenu when pressing the confirm button", () => {
    const { getByText } = renderModal(true);
    fireEvent.press(getByText(t("profil.confirm")));
    expect(mockGenerateMenu).toHaveBeenCalled();
  });
});
