import { View, Text, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import { useLanguage } from "../../hooks/profil/useLanguage";
import { ui } from "../../../constants/theme/styles";

export const LanguageMenu = () => {
  const { t } = useTranslation();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { currentLanguage, changeLanguage } = useLanguage();

  const LANGUAGES = [
    { label: t("profil.french"), value: "fr" },
    { label: t("profil.english"), value: "en" },
  ];

  const selectedLabel = LANGUAGES.find(l => l.value === currentLanguage)?.label;
  const handleSelect = (value: string) => {
    changeLanguage(value);
    setDropdownOpen(false);
  };

  const itemClass = (value: string) =>
    `px-4 py-3 ${value === currentLanguage ? "bg-buttonBgBlue" : "bg-white"}`;

  const labelClass = (value: string) =>
    `${ui.h3} ${value === currentLanguage ? "text-white" : ""}`;

  return (
    <View className="gap-2">
      <Text className={ui.h2}>{t("profil.languageTitle")}</Text>
      <View>
        <Pressable
          onPress={() => setDropdownOpen(!dropdownOpen)}
          className={ui.languageButton}
        >
          <Text className={ui.h3}>{selectedLabel}</Text>
          <Ionicons
            name={dropdownOpen ? "chevron-up" : "chevron-down"}
            size={16}
            color="gray"
          />
        </Pressable>
        {dropdownOpen && (
          <View className={ui.dropDown}>
            {LANGUAGES.map(lang => (
              <Pressable
                key={lang.value}
                onPress={() => handleSelect(lang.value)}
                className={itemClass(lang.value)}
              >
                <Text className={labelClass(lang.value)}>{lang.label}</Text>
              </Pressable>
            ))}
          </View>
        )}
      </View>
    </View>
  );
};
