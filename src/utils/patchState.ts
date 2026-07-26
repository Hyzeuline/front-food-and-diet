export const patchState =
  <T>(patch: Partial<NoInfer<T>>) =>
  (prev: T): T => ({ ...prev, ...patch });
