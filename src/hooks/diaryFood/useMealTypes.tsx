import { useTranslation } from "react-i18next";
import {
  MaterialCommunityIcons,
  Octicons,
  FontAwesome,
  Ionicons,
} from "@expo/vector-icons";
import { colors } from "../../../constants/theme/colors";

const ICON_SIZE = 20;
const ICON_COLOR = colors.iconSecondary;

export const useMealTypes = () => {
  const { t } = useTranslation();

  return [
    {
      label: t("menus.breakfast"),
      value: "breakfast",
      icon: (
        <MaterialCommunityIcons
          name="weather-sunset"
          size={ICON_SIZE}
          color={ICON_COLOR}
        />
      ),
    },
    {
      label: t("menus.lunch"),
      value: "lunch",
      icon: <Octicons name="sun" size={ICON_SIZE} color={ICON_COLOR} />,
    },
    {
      label: t("menus.dinner"),
      value: "dinner",
      icon: <FontAwesome name="moon-o" size={ICON_SIZE} color={ICON_COLOR} />,
    },
    {
      label: t("diary.snack"),
      value: "snack",
      icon: (
        <Ionicons
          name="nutrition-outline"
          size={ICON_SIZE}
          color={ICON_COLOR}
        />
      ),
    },
  ];
};
