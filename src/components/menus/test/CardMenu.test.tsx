import { render, fireEvent } from "@testing-library/react-native";
import { CardMenu } from "../CardMenu";

jest.mock("react-i18next");
jest.mock("@expo/vector-icons");

const t = (key: string) => key;

const defaultProps = {
  type: "lunch" as const,
  dishes: ["Poulet rôti", "Haricots verts"],
  imageUrl: null,
  onAddToDiary: jest.fn(),
};

const renderCard = (props = {}) =>
  render(<CardMenu {...defaultProps} {...props} />);

beforeEach(() => jest.clearAllMocks());

describe("CardMenu - display", () => {
  it("should display the meal title", () => {
    const { getByText } = renderCard();
    expect(getByText("menus.lunch")).toBeOnTheScreen();
  });

  it("should display all dishes", () => {
    const { getByText } = renderCard();
    expect(getByText("Poulet rôti")).toBeOnTheScreen();
    expect(getByText("Haricots verts")).toBeOnTheScreen();
  });

  it("should display the addToDiary button", () => {
    const { getByLabelText } = renderCard();
    expect(getByLabelText(t("menus.addToDiary"))).toBeOnTheScreen();
  });

  it("should not render image when imageUrl is null", () => {
    const { queryByTestId } = renderCard({ imageUrl: null });
    expect(queryByTestId("card-image")).toBeNull();
  });

  it("should render image when imageUrl is provided", () => {
    const { getByTestId } = renderCard({ imageUrl: "https://example.com/img.jpg" });
    expect(getByTestId("card-image")).toBeOnTheScreen();
  });
});

describe("CardMenu - actions", () => {
  it("should call onAddToDiary when pressing the button", () => {
    const onAddToDiary = jest.fn();
    const { getByLabelText } = renderCard({ onAddToDiary });
    fireEvent.press(getByLabelText(t("menus.addToDiary")));
    expect(onAddToDiary).toHaveBeenCalled();
  });
});
