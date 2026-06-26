import { createContext } from "react";

export type Diet = "omnivore" | "vegetarian";

export type TDietAllergiesContext = {
  diet: Diet;
  allergies: string[];
  setDiet: (diet: Diet) => void;
  setAllergies: (allergies: string[]) => void;
};

export const DietAllergiesContext = createContext<TDietAllergiesContext>({
  diet: "omnivore",
  allergies: [],
  setDiet: () => {},
  setAllergies: () => {},
});
