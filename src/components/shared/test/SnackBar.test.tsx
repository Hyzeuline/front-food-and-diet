import { showToast } from "../SnackBar";
import Toast from "react-native-toast-message";

jest.mock("react-native-toast-message", () => ({
  __esModule: true,
  default: { show: jest.fn() },
}));

beforeEach(() => jest.clearAllMocks());

describe("showToast", () => {
  it("should call Toast.show with correct params for success", () => {
    showToast({ type: "success", message: "ok", bg: "#fff", textColor: "#000" });
    expect(Toast.show).toHaveBeenCalledWith({
      type: "success",
      text1: "ok",
      position: "top",
      visibilityTime: 4000,
      props: { bg: "#fff", textColor: "#000" },
    });
  });

  it("should call Toast.show with correct params for error", () => {
    showToast({ type: "error", message: "oops", bg: "#f00", textColor: "#fff" });
    expect(Toast.show).toHaveBeenCalledWith({
      type: "error",
      text1: "oops",
      position: "top",
      visibilityTime: 4000,
      props: { bg: "#f00", textColor: "#fff" },
    });
  });
});
