import { useReducer } from "react";

const toggleReducer = (state: boolean) => !state;

export const useToggle = (initialValue: boolean) => {
  const [value, dispatch] = useReducer(toggleReducer, initialValue);
  return [value, dispatch] as const;
};
