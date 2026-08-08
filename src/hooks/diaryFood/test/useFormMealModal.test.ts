import { renderHook, act } from "@testing-library/react-native";
import { useFormMealModal, MAX_MEAL_PHOTOS } from "../useFormMealModal";
import { type DiaryEntry } from "../../../types/diary";

const mockAddMeal = jest.fn();
const mockUpdateMeal = jest.fn();

jest.mock("../useAddToDiary", () => ({
  useAddToDiary: () => ({ mutate: mockAddMeal, isPending: false }),
}));

jest.mock("../useUpdateMeal", () => ({
  useUpdateMeal: () => ({ mutate: mockUpdateMeal, isPending: false }),
}));

const entry: DiaryEntry = {
  id: 5,
  date: "2026-07-26",
  mealType: "dinner",
  description: "pasta",
  photos: ["file://a.jpg"],
  fromMenu: false,
  analysis: null,
};

beforeEach(() => jest.clearAllMocks());

describe("useFormMealModal", () => {
  it("should open in add mode", () => {
    const { result } = renderHook(() => useFormMealModal());
    act(() => result.current.open());
    expect(result.current.isVisible).toBe(true);
    expect(result.current.isEditing).toBe(false);
  });

  it("should prefill and switch to edit mode via openForEdit", () => {
    const { result } = renderHook(() => useFormMealModal());
    act(() => result.current.openForEdit(entry));
    expect(result.current.isEditing).toBe(true);
    expect(result.current.mealType).toBe("dinner");
    expect(result.current.description).toBe("pasta");
    expect(result.current.photos).toEqual(["file://a.jpg"]);
  });

  it("should call addMeal (not updateMeal) on confirm in add mode", () => {
    const { result } = renderHook(() => useFormMealModal());
    act(() => result.current.open());
    act(() => result.current.setDescription("salade"));
    act(() => result.current.confirm());
    expect(mockAddMeal).toHaveBeenCalledTimes(1);
    expect(mockAddMeal.mock.calls[0][0]).toMatchObject({
      mealType: "lunch",
      description: "salade",
    });
    expect(mockUpdateMeal).not.toHaveBeenCalled();
  });

  it("should call updateMeal with the id on confirm in edit mode", () => {
    const { result } = renderHook(() => useFormMealModal());
    act(() => result.current.openForEdit(entry));
    act(() => result.current.confirm());
    expect(mockUpdateMeal).toHaveBeenCalledTimes(1);
    expect(mockUpdateMeal.mock.calls[0][0]).toMatchObject({
      id: 5,
      mealType: "dinner",
    });
    expect(mockAddMeal).not.toHaveBeenCalled();
  });

  it("should cap the number of photos at MAX_MEAL_PHOTOS", () => {
    const { result } = renderHook(() => useFormMealModal());
    act(() => result.current.open());
    act(() => {
      for (let i = 0; i < MAX_MEAL_PHOTOS + 2; i++) {
        result.current.addPhoto(`file://p${i}.jpg`);
      }
    });
    expect(result.current.photos).toHaveLength(MAX_MEAL_PHOTOS);
  });

  it("should remove the given photo", () => {
    const { result } = renderHook(() => useFormMealModal());
    act(() => result.current.open());
    act(() => result.current.addPhoto("file://a.jpg"));
    act(() => result.current.addPhoto("file://b.jpg"));
    act(() => result.current.removePhoto("file://a.jpg"));
    expect(result.current.photos).toEqual(["file://b.jpg"]);
  });

  it("should close the modal on success", () => {
    mockAddMeal.mockImplementation((_payload, handlers) => handlers.onSuccess());
    const { result } = renderHook(() => useFormMealModal());
    act(() => result.current.open());
    expect(result.current.isVisible).toBe(true);
    act(() => result.current.confirm());
    expect(result.current.isVisible).toBe(false);
  });

  it("should set the API error message on failure", () => {
    mockAddMeal.mockImplementation((_payload, handlers) =>
      handlers.onError({ response: { data: { message: "Boom" } } }),
    );
    const { result } = renderHook(() => useFormMealModal());
    act(() => result.current.open());
    act(() => result.current.confirm());
    expect(result.current.errorMessage).toBe("Boom");
  });

  it("should fall back to a translated message when the error has no API message", () => {
    mockAddMeal.mockImplementation((_payload, handlers) => handlers.onError({}));
    const { result } = renderHook(() => useFormMealModal());
    act(() => result.current.open());
    act(() => result.current.confirm());
    expect(result.current.errorMessage).toBe("diary.addError");
  });
});
