import { renderHook, act } from "@testing-library/react-native";
import { useConsentForm } from "../useConsentForm";

describe("useConsentForm", () => {
  it("should start with unchecked consents and no error", () => {
    const { result } = renderHook(() => useConsentForm(jest.fn()));
    expect(result.current.acceptTerms).toBe(false);
    expect(result.current.consentHealth).toBe(false);
    expect(result.current.canAccept).toBe(false);
    expect(result.current.showError).toBe(false);
  });

  it("should toggle each consent independently", () => {
    const { result } = renderHook(() => useConsentForm(jest.fn()));

    act(() => result.current.toggleAcceptTerms());
    expect(result.current.acceptTerms).toBe(true);
    expect(result.current.canAccept).toBe(false);

    act(() => result.current.toggleConsentHealth());
    expect(result.current.consentHealth).toBe(true);
    expect(result.current.canAccept).toBe(true);
  });

  it("should show an error and not call onAccept when consents are incomplete", () => {
    const onAccept = jest.fn();
    const { result } = renderHook(() => useConsentForm(onAccept));

    act(() => result.current.handleAccept());

    expect(result.current.showError).toBe(true);
    expect(onAccept).not.toHaveBeenCalled();
  });

  it("should call onAccept with the health consent when both are checked", () => {
    const onAccept = jest.fn();
    const { result } = renderHook(() => useConsentForm(onAccept));

    act(() => result.current.toggleAcceptTerms());
    act(() => result.current.toggleConsentHealth());
    act(() => result.current.handleAccept());

    expect(result.current.showError).toBe(false);
    expect(onAccept).toHaveBeenCalledWith(true);
  });
});
