import { View, Text, Pressable, Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import RNDateTimePicker, { DateTimePickerChangeEvent } from "@react-native-community/datetimepicker";
import { useTranslation } from "react-i18next";
import { ui } from "../../../constants/theme/styles";
import { useToggle } from "../../hooks/shared/useToggle";

interface DatePickerProps {
  label: string;
  value: Date;
  onChange: (date: Date) => void;
  labelClassName?: string;
}

const DatePicker = ({ label, value, onChange, labelClassName }: DatePickerProps) => {
  const { i18n } = useTranslation();
  const [open, toggle] = useToggle(false);

  const chevronIcon = open ? "chevron-up" : "chevron-down";

  const formattedDate = value.toLocaleDateString(i18n.language, {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  const handleValueChange = (_event: DateTimePickerChangeEvent, date: Date) => {
    if (Platform.OS === "android") toggle();
    onChange(date);
  };

  const handleDismiss = () => {
    if (Platform.OS === "android") toggle();
  };

  return (
    <View className={ui.filter.filterSection}>
      <Text className={labelClassName ?? ui.common.h3}>{label}</Text>
      <View>
        <Pressable onPress={toggle} className={ui.filter.filterButton}>
          <Ionicons name="calendar-outline" size={20} color="gray" />
          <Text className={ui.filter.dateValue}>{formattedDate}</Text>
          <Ionicons name={chevronIcon} size={16} color="gray" />
        </Pressable>
        {open && (
          <RNDateTimePicker
            value={value}
            mode="date"
            display={Platform.OS === "ios" ? "inline" : "default"}
            onValueChange={handleValueChange}
            onDismiss={handleDismiss}
            locale={i18n.language}
          />
        )}
      </View>
    </View>
  );
};

export default DatePicker;
