import { renderHook, act } from "@testing-library/react-native";
import { useVisibleModal } from "../useVisibleModal";

describe("useVisibleModal", () => {
  it("should be hidden by default", () => {
    const { result } = renderHook(() => useVisibleModal());
    expect(result.current.isVisible).toBe(false);
  });

  it("should be visible after open()", () => {
    const { result } = renderHook(() => useVisibleModal());
    act(() => result.current.open());
    expect(result.current.isVisible).toBe(true);
  });

  it("should be hidden again after close()", () => {
    const { result } = renderHook(() => useVisibleModal());
    act(() => result.current.open());
    act(() => result.current.close());
    expect(result.current.isVisible).toBe(false);
  });
});
