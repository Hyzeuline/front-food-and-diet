import { render, fireEvent } from "@testing-library/react-native";
import { Text } from "react-native";
import AppModal from "../AppModal";

const t = (key: string) => key;

jest.mock("react-i18next");

const defaultProps = {
  isVisible: true,
  title: "Test title",
  onCancel: jest.fn(),
  onConfirm: jest.fn(),
};

const renderModal = (props = {}) =>
  render(<AppModal {...defaultProps} {...props} />);

beforeEach(() => jest.clearAllMocks());

describe("AppModal - visibility", () => {
  it("should not show content when isVisible is false", () => {
    const { queryByText } = renderModal({ isVisible: false });
    expect(queryByText("Test title")).toBeNull();
  });

  it("should show the title when isVisible is true", () => {
    const { getByText } = renderModal();
    expect(getByText("Test title")).toBeOnTheScreen();
  });
});

describe("AppModal - display", () => {
  it("should display cancel and confirm buttons", () => {
    const { getByText } = renderModal();
    expect(getByText(t("profil.cancel"))).toBeOnTheScreen();
    expect(getByText(t("profil.confirm"))).toBeOnTheScreen();
  });

  it("should render children", () => {
    const { getByText } = renderModal({
      children: <Text>Child content</Text>,
    });
    expect(getByText("Child content")).toBeOnTheScreen();
  });

  it("should not display a title when title is undefined", () => {
    const { queryByText } = renderModal({ title: undefined });
    expect(queryByText("Test title")).toBeNull();
  });
});

describe("AppModal - actions", () => {
  it("should call onCancel when pressing the cancel button", () => {
    const onCancel = jest.fn();
    const { getByText } = renderModal({ onCancel });
    fireEvent.press(getByText(t("profil.cancel")));
    expect(onCancel).toHaveBeenCalled();
  });

  it("should call onConfirm when pressing the confirm button", () => {
    const onConfirm = jest.fn();
    const { getByText } = renderModal({ onConfirm });
    fireEvent.press(getByText(t("profil.confirm")));
    expect(onConfirm).toHaveBeenCalled();
  });

  it("should not call onConfirm when isPending is true", () => {
    const onConfirm = jest.fn();
    const { getByText } = renderModal({ isPending: true, onConfirm });
    fireEvent.press(getByText(t("profil.confirm")));
    expect(onConfirm).not.toHaveBeenCalled();
  });
});
