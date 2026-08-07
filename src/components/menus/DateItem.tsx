import { Text, TouchableOpacity } from "react-native";
import { ui } from "../../../constants/theme/styles";

type DateItemProps = {
  day: string;
  number: number;
  selected: boolean;
  onPress: () => void;
};

export const DateItem = ({ day, number, selected, onPress }: DateItemProps) => {
  return (
    <TouchableOpacity
      className={`${ui.menus.dateItem} ${selected ? ui.menus.dateItemSelected : ui.menus.dateItemUnselected}`}
      onPress={onPress}
    >
      <Text className={selected ? ui.menus.dateItemDaySelected : ui.menus.dateItemDay}>
        {day}
      </Text>
      <Text
        className={selected ? ui.menus.dateItemNumberSelected : ui.menus.dateItemNumber}
      >
        {number}
      </Text>
    </TouchableOpacity>
  );
};
