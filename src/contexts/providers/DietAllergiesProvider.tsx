import { useContext, type ReactNode } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { DietAllergiesContext, Diet } from "../DietAllergiesContext";
import { AuthContext } from "../AuthContext";
import { api } from "../../../lib/axios";
import { useTranslation } from "react-i18next";
import { showToast } from "../../components/shared/SnackBar";
import { colors } from "../../../constants/theme/colors";

type TProps = {
  children: ReactNode;
};

type TPreferences = {
  diet: Diet;
  allergies: string[];
};

const DietAllergiesProvider = ({ children }: TProps) => {
  const { t } = useTranslation();
  const { user } = useContext(AuthContext);
  const queryClient = useQueryClient();

  const queryKey = ["dietAllergies", user?.id];

  const { data } = useQuery<TPreferences>({
    queryKey,
    enabled: !!user?.id,
    staleTime: Infinity,
    retry: false,
    queryFn: async () => {
      try {
        const res = await api.get(`/users/${user?.id}`);
        return {
          diet: res.data.diet as Diet,
          allergies: res.data.allergies as string[],
        };
      } catch (err) {
        if (axios.isAxiosError(err) && err.response?.status === 404) {
          return { diet: "omnivore", allergies: [] };
        }
        showToast({
          type: "error",
          message: t("menus.loadPreferencesError"),
          bg: colors.labelBgError,
          textColor: colors.textError,
        });
        throw err;
      }
    },
  });

  const diet = data?.diet ?? "omnivore";
  const allergies = data?.allergies ?? [];

  const setDiet = (newDiet: Diet) =>
    queryClient.setQueryData<TPreferences>(queryKey, (old) => ({
      diet: newDiet,
      allergies: old?.allergies ?? [],
    }));

  const setAllergies = (newAllergies: string[]) =>
    queryClient.setQueryData<TPreferences>(queryKey, (old) => ({
      diet: old?.diet ?? "omnivore",
      allergies: newAllergies,
    }));

  return (
    <DietAllergiesContext.Provider
      value={{ diet, allergies, setDiet, setAllergies }}
    >
      {children}
    </DietAllergiesContext.Provider>
  );
};

export default DietAllergiesProvider;
