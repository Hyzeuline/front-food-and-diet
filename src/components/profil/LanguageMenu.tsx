import { useTranslation } from "react-i18next";
import { useLanguage } from "../../hooks/profil/useLanguage";
import { DropdownMenu } from "../shared/DropdownMenu";

export const LanguageMenu = () => {
  const { t } = useTranslation();
  const { currentLanguage, changeLanguage } = useLanguage();

  const LANGUAGES = [
    { label: t("profil.french"), value: "fr" },
    { label: t("profil.english"), value: "en" },
  ];

  return (
    <DropdownMenu
      label={t("profil.languageTitle")}
      items={LANGUAGES}
      value={currentLanguage}
      onChange={changeLanguage}
      activeColor="bg-buttonBgBlue"
    />
  );
};
