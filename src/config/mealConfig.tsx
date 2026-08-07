import { colors } from "../../constants/theme/colors";
import {
  MaterialCommunityIcons,
  Octicons,
  FontAwesome,
  Ionicons,
} from "@expo/vector-icons";
import { type DiaryEntry } from "../types/diary";

type MealConfig = {
  iconCircleBg: string;
  icon: React.ReactNode;
  labelKey: string;
};

export const MEAL_CONFIG: Record<DiaryEntry["mealType"], MealConfig> = {
  breakfast: {
    iconCircleBg: "bg-buttonBgGreen",
    icon: <MaterialCommunityIcons name="weather-sunset" size={24} color={colors.iconOnAccent} />,
    labelKey: "menus.breakfast",
  },
  lunch: {
    iconCircleBg: "bg-darkYellow",
    icon: <Octicons name="sun" size={24} color={colors.iconOnAccent} />,
    labelKey: "menus.lunch",
  },
  dinner: {
    iconCircleBg: "bg-buttonBgPurple",
    icon: <FontAwesome name="moon-o" size={24} color={colors.iconOnAccent} />,
    labelKey: "menus.dinner",
  },
  snack: {
    iconCircleBg: "bg-buttonBgBlue",
    icon: <Ionicons name="nutrition-outline" size={24} color={colors.iconPrimary} />,
    labelKey: "diary.snack",
  },
};
