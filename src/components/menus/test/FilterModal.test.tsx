import { render, fireEvent, waitFor } from "@testing-library/react-native";
import { FilterModal } from "../FilterModal";
import { useUpdateDietAllergies } from "../../../hooks/menus/useUpdateDietAllergies";
import { useGenerateMenu } from "../../../hooks/menus/useGenerateMenu";
import { DietAllergiesContext } from "../../../contexts/DietAllergiesContext";

const t = (key: string) => key;
const mockUpdateDietAllergies = jest.fn();
const mockGenerateMenu = jest.fn();

jest.mock("../../../hooks/menus/useUpdateDietAllergies", () => ({
  useUpdateDietAllergies: jest.fn(),
}));

jest.mock("../../../hooks/menus/useGenerateMenu", () => ({
  useGenerateMenu: jest.fn(),
}));

jest.mock("react-i18next");
jest.mock("@expo/vector-icons");

const renderModal = (isVisible: boolean, onCancel = jest.fn()) =>
  render(
    <DietAllergiesContext.Provider
      value={{
        diet: "omnivore",
        allergies: [],
        setDiet: jest.fn(),
        setAllergies: jest.fn(),
      }}
    >
      <FilterModal isVisible={isVisible} onCancel={onCancel} />
    </DietAllergiesContext.Provider>,
  );

beforeEach(() => {
  jest.clearAllMocks();
  (useUpdateDietAllergies as jest.Mock).mockReturnValue({
    mutate: mockUpdateDietAllergies.mockImplementation((_, { onSuccess }) =>
      onSuccess?.(),
    ),
    isPending: false,
  });
  (useGenerateMenu as jest.Mock).mockReturnValue({
    mutate: mockGenerateMenu,
    isPending: false,
  });
});

describe("FilterModal - visibility", () => {
  it("should not be visible when isVisible is false", () => {
    const { queryByText } = renderModal(false);
    expect(queryByText(t("menus.updateDietAllergies"))).toBeNull();
  });

  it("should be visible and show the title when isVisible is true", () => {
    const { getByText } = renderModal(true);
    expect(getByText(t("menus.updateDietAllergies"))).toBeOnTheScreen();
  });
});

describe("FilterModal - actions", () => {
  it("should call onCancel when pressing the cancel button", () => {
    const onCancel = jest.fn();
    const { getByText } = renderModal(true, onCancel);
    fireEvent.press(getByText(t("profil.cancel")));
    expect(onCancel).toHaveBeenCalled();
  });

  it("should call updateDietAllergies then onCancel then generateMenu when pressing confirm", async () => {
    const onCancel = jest.fn();
    const { getByText } = renderModal(true, onCancel);
    fireEvent.press(getByText(t("profil.confirm")));

    await waitFor(() => {
      expect(mockUpdateDietAllergies).toHaveBeenCalled();
      expect(onCancel).toHaveBeenCalled();
      expect(mockGenerateMenu).toHaveBeenCalled();
    });
  });

  it("should call onCancel but not generateMenu when updateDietAllergies fails", async () => {
    mockUpdateDietAllergies.mockImplementation(() => {});
    const onCancel = jest.fn();
    const { getByText } = renderModal(true, onCancel);
    fireEvent.press(getByText(t("profil.confirm")));

    await waitFor(() => {
      expect(onCancel).toHaveBeenCalled();
      expect(mockUpdateDietAllergies).toHaveBeenCalled();
    });
    expect(mockGenerateMenu).not.toHaveBeenCalled();
  });
});
