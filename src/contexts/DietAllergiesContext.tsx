import { createContext } from "react";

export type TDietAllergiesContext = {
  diet: string;
  allergies: string[];
  setDiet: (diet: string) => void;
  setAllergies: (allergies: string[]) => void;
};

export const DietAllergiesContext = createContext<TDietAllergiesContext>({
  diet: "omnivore",
  allergies: [],
  setDiet: () => {},
  setAllergies: () => {},
});
