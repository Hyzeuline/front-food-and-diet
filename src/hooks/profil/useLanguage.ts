import { useTranslation } from "react-i18next";
import * as SecureStore from "expo-secure-store";
import { LANGUAGE_KEY } from "../../../constants/storageKeys";

export const useLanguage = () => {
  const { i18n } = useTranslation();

  const changeLanguage = async (lang: string) => {
    await SecureStore.setItemAsync(LANGUAGE_KEY, lang);
    await i18n.changeLanguage(lang);
  };

  return { currentLanguage: i18n.language, changeLanguage };
};
