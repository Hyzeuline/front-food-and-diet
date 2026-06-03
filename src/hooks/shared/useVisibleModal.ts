import { useReducer } from "react";

type State = { isVisible: boolean };
type Action = { type: "OPEN" } | { type: "CLOSE" };

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "OPEN":
      return { isVisible: true };
    case "CLOSE":
      return { isVisible: false };
  }
};

export const useVisibleModal = () => {
  const [{ isVisible }, dispatch] = useReducer(reducer, { isVisible: false });

  return {
    isVisible,
    open: () => dispatch({ type: "OPEN" }),
    close: () => dispatch({ type: "CLOSE" }),
  };
};
