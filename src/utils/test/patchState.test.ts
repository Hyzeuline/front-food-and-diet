import { patchState } from "../patchState";

type State = { a: number; b: number };

describe("patchState", () => {
  it("should merge the patch into the previous state", () => {
    const prev: State = { a: 1, b: 2 };
    expect(patchState<State>({ b: 3 })(prev)).toEqual({ a: 1, b: 3 });
  });

  it("should not mutate the previous state", () => {
    const prev: State = { a: 1, b: 2 };
    patchState<State>({ b: 3 })(prev);
    expect(prev).toEqual({ a: 1, b: 2 });
  });

  it("should return a new reference", () => {
    const prev: State = { a: 1, b: 2 };
    expect(patchState<State>({ a: 2 })(prev)).not.toBe(prev);
  });
});
