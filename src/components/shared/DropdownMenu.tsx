import { Text, View, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { ReactNode } from "react";
import { ui } from "../../../constants/theme/styles";
import { useToggle } from "../../hooks/shared/useToggle";
import { colors } from "../../../constants/theme/colors";

interface DropdownMenuProps {
  label: string;
  items: { label: string; value: string; icon?: ReactNode }[];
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
  const selectedItem = items.find(item => item.value === value);
  const selectedLabel = selectedItem?.label;

  const handleSelect = (val: string) => {
    onChange(val);
    toggle();
  };

  const itemClass = (val: string) =>
    `${ui.filter.dropDownItem} ${val === value ? ui.filter.dropdownItemActive : ui.filter.dropdownItemInactive}`;

  const labelClass = (val: string) =>
    `${ui.filter.dropdownItemLabel} ${val === value ? ui.filter.dropdownItemLabelActive : ""}`;

  return (
    <View className={ui.filter.filterSection}>
      <Text className={ui.common.h3}>{label}</Text>
      <View>
        <Pressable onPress={toggle} className={ui.filter.filterButton}>
          {selectedItem?.icon && <View>{selectedItem.icon}</View>}
          <Text className={ui.filter.dropdownLabel}>
            {selectedLabel ?? label}
          </Text>
          <Ionicons name={chevronIcon} size={16} color={colors.iconSecondary} />
        </Pressable>
        {open && (
          <View className={ui.filter.dropDown}>
            {items.map(item => (
              <Pressable
                key={item.value}
                onPress={() => handleSelect(item.value)}
                className={itemClass(item.value)}
              >
                {item.icon && <View>{item.icon}</View>}
                <Text className={labelClass(item.value)}>{item.label}</Text>
                {item.value === value && (
                  <Ionicons name="checkmark" size={18} color={colors.iconOnAccent} />
                )}
              </Pressable>
            ))}
          </View>
        )}
      </View>
    </View>
  );
};
