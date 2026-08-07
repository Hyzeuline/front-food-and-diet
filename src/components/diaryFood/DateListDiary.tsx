import { View } from "react-native";
import { type GestureResponderHandlers } from "react-native";
import { DateItem } from "../menus/DateItem";
import { type DiaryDay } from "../../hooks/diaryFood/useDiaryDateNavigation";
import { ui } from "../../../constants/theme/styles";

type DateListDiaryProps = {
  days: DiaryDay[];
  isSelected: (date: Date) => boolean;
  onSelect: (date: Date) => void;
  panHandlers: GestureResponderHandlers;
};

export const DateListDiary = ({ days, isSelected, onSelect, panHandlers }: DateListDiaryProps) => {
  return (
    <View className={ui.menus.dateList} {...panHandlers}>
      {days.map((item) => (
        <DateItem
          key={item.id}
          day={item.day}
          number={item.number}
          month={item.month}
          selected={isSelected(item.date)}
          onPress={() => onSelect(item.date)}
        />
      ))}
    </View>
  );
};
