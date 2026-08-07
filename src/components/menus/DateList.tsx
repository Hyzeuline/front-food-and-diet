import { Text, View } from "react-native";
import { useTranslation } from "react-i18next";
import { useContext } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { DateItem } from "./DateItem";
import { ui } from "../../../constants/theme/styles";
import { AuthContext } from "../../contexts/AuthContext";
import { getWeekDays } from "../../utils/menus/getWeekDays";

type DateListProps = {
  selectedIndex: number;
  onSelect: (index: number) => void;
};

export const DateList = ({ selectedIndex, onSelect }: DateListProps) => {
  const { i18n } = useTranslation();
  const queryClient = useQueryClient();
  const { user } = useContext(AuthContext);
  const generatedAt = queryClient.getQueryData<Date | string>([
    "menu-generated-at",
    user?.id,
  ]);

  const startDate = generatedAt ? new Date(generatedAt) : new Date();
  const days = getWeekDays(startDate, i18n.language);
  const monthYearLabel = startDate.toLocaleDateString(i18n.language, {
    month: "long",
    year: "numeric",
  });
  const capitalizedMonthYearLabel =
    monthYearLabel.charAt(0).toUpperCase() + monthYearLabel.slice(1);

  return (
    <View className={ui.menus.dateSection}>
      <Text className={ui.menus.monthLabel}>{capitalizedMonthYearLabel}</Text>
      <View className={ui.menus.dateList}>
        {days.map((item, index) => (
          <DateItem
            key={item.id}
            day={item.day}
            number={item.number}
            selected={selectedIndex === index}
            onPress={() => onSelect(index)}
          />
        ))}
      </View>
    </View>
  );
};
