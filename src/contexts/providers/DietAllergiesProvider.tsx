import { useState, useEffect, useContext, type ReactNode } from "react";
import { DietAllergiesContext, Diet } from "../DietAllergiesContext";
import { AuthContext } from "../AuthContext";
import { api } from "../../../lib/axios";
import { useTranslation } from "react-i18next";
import { showToast } from "../../components/shared/SnackBar";
import { colors } from "../../../constants/theme/colors";

type TProps = {
  children: ReactNode;
};

const DietAllergiesProvider = ({ children }: TProps) => {
  const { t } = useTranslation();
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
      .catch((err) => {
        if (err?.response?.status === 404) return;
        showToast({
          type: "error",
          message: t("menus.loadPreferencesError"),
          bg: colors.labelBgError,
          textColor: colors.textError,
        });
      });
  }, [user?.id, t]);

  return (
    <DietAllergiesContext.Provider value={{ diet, allergies, setDiet, setAllergies }}>
      {children}
    </DietAllergiesContext.Provider>
  );
};

export default DietAllergiesProvider;
