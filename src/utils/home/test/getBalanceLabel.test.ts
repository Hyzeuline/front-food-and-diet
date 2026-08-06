import { getBalanceLabel } from "../getBalanceLabel";

describe("getBalanceLabel", () => {
  it("should return good for an average of 4 or more", () => {
    expect(getBalanceLabel(5)).toBe("good");
    expect(getBalanceLabel(4)).toBe("good");
  });

  it("should return medium between 2.5 and 4", () => {
    expect(getBalanceLabel(3.9)).toBe("medium");
    expect(getBalanceLabel(2.5)).toBe("medium");
  });

  it("should return bad below 2.5", () => {
    expect(getBalanceLabel(2.4)).toBe("bad");
    expect(getBalanceLabel(0)).toBe("bad");
  });

  it("should return null when there is no average", () => {
    expect(getBalanceLabel(null)).toBeNull();
  });
});
