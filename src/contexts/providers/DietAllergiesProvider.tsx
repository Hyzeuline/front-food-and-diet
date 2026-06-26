import { useState, useEffect, useContext, type ReactNode } from "react";
import { DietAllergiesContext, Diet } from "../DietAllergiesContext";
import { AuthContext } from "../AuthContext";
import { api } from "../../../lib/axios";

type TProps = {
  children: ReactNode;
};

const DietAllergiesProvider = ({ children }: TProps) => {
  const { user } = useContext(AuthContext);
  const [diet, setDiet] = useState<Diet>("omnivore");
  const [allergies, setAllergies] = useState<string[]>([]);

  useEffect(() => {
    if (!user?.id) return;
    api
      .get(`/users/${user.id}`)
      .then((res) => {
        setDiet(res.data.diet as Diet);
        setAllergies(res.data.allergies);
      })
      .catch(() => {});
  }, [user?.id]);

  return (
    <DietAllergiesContext.Provider value={{ diet, allergies, setDiet, setAllergies }}>
      {children}
    </DietAllergiesContext.Provider>
  );
};

export default DietAllergiesProvider;
