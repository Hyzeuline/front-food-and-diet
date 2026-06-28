import { Text, View, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { ui } from "../../../constants/theme/styles";
import { useToggle } from "../../hooks/shared/useToggle";

interface DropdownMenuProps {
  label: string;
  items: { label: string; value: string }[];
  value: string | null;
  onChange: (value: string) => void;
}

export const DropdownMenu = ({
  label,
  items,
  value,
  onChange,
}: DropdownMenuProps) => {
  const [open, toggle] = useToggle(false);

  const chevronIcon = open ? "chevron-up" : "chevron-down";
  const selectedLabel = items.find(item => item.value === value)?.label;

  const handleSelect = (val: string) => {
    onChange(val);
    toggle();
  };

  const itemClass = (val: string) =>
    `${ui.filter.dropDownOption} ${val === value ? "bg-buttonBgGreen" : "bg-buttonBgWhite"}`;

  const labelClass = (val: string) =>
    `${ui.common.h3} ${val === value ? "text-white" : ""}`;

  return (
    <View className={ui.filter.filterSection}>
      <Text className={ui.common.h3}>{label}</Text>
      <View>
        <Pressable onPress={toggle} className={ui.filter.filterButton}>
          <Text className={ui.common.h4}>{selectedLabel ?? label}</Text>
          <Ionicons name={chevronIcon} size={16} color="gray" />
        </Pressable>
        {open && (
          <View className={ui.filter.dropDown}>
            {items.map(item => (
              <Pressable
                key={item.value}
                onPress={() => handleSelect(item.value)}
                className={itemClass(item.value)}
              >
                <Text className={labelClass(item.value)}>{item.label}</Text>
              </Pressable>
            ))}
          </View>
        )}
      </View>
    </View>
  );
};
