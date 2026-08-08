import { Text, View } from "react-native";
import { type GestureResponderHandlers } from "react-native";
import { useTranslation } from "react-i18next";
import { DateItem } from "../menus/DateItem";
import { type DiaryDay } from "../../hooks/diaryFood/useDiaryDateNavigation";
import { ui } from "../../../constants/theme/styles";

type DateListDiaryProps = {
  days: DiaryDay[];
  selectedDate: Date;
  isSelected: (date: Date) => boolean;
  onSelect: (date: Date) => void;
  panHandlers: GestureResponderHandlers;
};

export const DateListDiary = ({
  days,
  selectedDate,
  isSelected,
  onSelect,
  panHandlers,
}: DateListDiaryProps) => {
  const { i18n } = useTranslation();

  const monthYearLabel = selectedDate.toLocaleDateString(i18n.language, {
    month: "long",
    year: "numeric",
  });
  const capitalizedMonthYearLabel =
    monthYearLabel.charAt(0).toUpperCase() + monthYearLabel.slice(1);

  return (
    <View className={ui.menus.dateSection}>
      <Text className={ui.menus.monthLabel}>{capitalizedMonthYearLabel}</Text>
      <View className={ui.menus.dateList} {...panHandlers}>
        {days.map((item) => (
          <DateItem
            key={item.id}
            day={item.day}
            number={item.number}
            selected={isSelected(item.date)}
            onPress={() => onSelect(item.date)}
          />
        ))}
      </View>
    </View>
  );
};
