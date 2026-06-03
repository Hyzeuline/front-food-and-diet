import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import fr from "../locales/fr/translation.json";
import en from "../locales/en/translation.json";
import * as SecureStore from "expo-secure-store";
import { LANGUAGE_KEY } from "../constants/storageKeys";

i18n.use(initReactI18next).init({
  compatibilityJSON: "v4",
  lng: "fr",
  fallbackLng: "en",
  resources: {
    fr: { translation: fr },
    en: { translation: en },
  },
  interpolation: {
    escapeValue: false,
  },
});

SecureStore.getItemAsync(LANGUAGE_KEY).then(lang => {
  if (lang) i18n.changeLanguage(lang);
});

export default i18n;
