import { useTranslation } from "react-i18next";
import {
  MaterialCommunityIcons,
  Octicons,
  FontAwesome,
  Ionicons,
} from "@expo/vector-icons";

const ICON_SIZE = 20;

export const useMealTypes = () => {
  const { t } = useTranslation();

  return [
    {
      label: t("menus.breakfast"),
      value: "breakfast",
      icon: (color: string) => (
        <MaterialCommunityIcons name="weather-sunset" size={ICON_SIZE} color={color} />
      ),
    },
    {
      label: t("menus.lunch"),
      value: "lunch",
      icon: (color: string) => (
        <Octicons name="sun" size={ICON_SIZE} color={color} />
      ),
    },
    {
      label: t("menus.dinner"),
      value: "dinner",
      icon: (color: string) => (
        <FontAwesome name="moon-o" size={ICON_SIZE} color={color} />
      ),
    },
    {
      label: t("diary.snack"),
      value: "snack",
      icon: (color: string) => (
        <Ionicons name="nutrition-outline" size={ICON_SIZE} color={color} />
      ),
    },
  ];
};
