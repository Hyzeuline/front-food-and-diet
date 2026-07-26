import { render } from "@testing-library/react-native";
import { ListMenu } from "../ListMenu";
import { type DayResponse } from "../../../types/menu";

const t = (key: string) => key;

jest.mock("react-i18next", () => ({
  useTranslation: () => ({ t: (k: string) => k, i18n: { language: "fr" } }),
}));

jest.mock("@expo/vector-icons");

const mockDay: DayResponse = {
  day: 1,
  breakfast: {
    meal: { id: 1, titleFr: "Tartines", titleEn: "Toast", imageUrl: null, recipeId: null },
    fruit: { id: 2, titleFr: "Banane", titleEn: "Banana", imageUrl: null, recipeId: null },
  },
  lunch: {
    maindish: { id: 3, titleFr: "Poulet rôti", titleEn: "Roast chicken", imageUrl: null, recipeId: null },
    garniture: { id: 4, titleFr: "Haricots", titleEn: "Beans", imageUrl: null, recipeId: null },
    starter: null,
    dessert: null,
  },
  dinner: {
    maindish: { id: 5, titleFr: "Soupe", titleEn: "Soup", imageUrl: null, recipeId: null },
    garniture: null,
    starter: null,
    dessert: { id: 6, titleFr: "Yaourt", titleEn: "Yogurt", imageUrl: null, recipeId: null },
  },
};

const mockPanHandlers = {};

describe("ListMenu - display", () => {
  it("should render nothing when selectedDay is undefined", () => {
    const { queryByText } = render(
      <ListMenu
        selectedDay={undefined}
        panHandlers={mockPanHandlers as never}
        onAddToDiary={jest.fn()}
      />,
    );
    expect(queryByText(t("menus.breakfast"))).toBeNull();
    expect(queryByText(t("menus.lunch"))).toBeNull();
    expect(queryByText(t("menus.dinner"))).toBeNull();
  });

  it("should render 3 meal cards when selectedDay is provided", () => {
    const { getByText } = render(
      <ListMenu
        selectedDay={mockDay}
        panHandlers={mockPanHandlers as never}
        onAddToDiary={jest.fn()}
      />,
    );
    expect(getByText(t("menus.breakfast"))).toBeOnTheScreen();
    expect(getByText(t("menus.lunch"))).toBeOnTheScreen();
    expect(getByText(t("menus.dinner"))).toBeOnTheScreen();
  });

  it("should render the French dish titles when language is fr", () => {
    const { getByText } = render(
      <ListMenu
        selectedDay={mockDay}
        panHandlers={mockPanHandlers as never}
        onAddToDiary={jest.fn()}
      />,
    );
    expect(getByText("Tartines")).toBeOnTheScreen();
    expect(getByText("Poulet rôti")).toBeOnTheScreen();
    expect(getByText("Soupe")).toBeOnTheScreen();
  });
});
