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
      className={`${ui.menus.dateItem} ${selected ? "bg-buttonBgGreen" : ""}`}
      onPress={onPress}
    >
      <Text className={ui.menus.dateItemDay}>{day}</Text>
      <Text className={ui.menus.dateItemNumber}>{number}</Text>
    </TouchableOpacity>
  );
};
