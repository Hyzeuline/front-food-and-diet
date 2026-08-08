import { Text, View, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { ReactNode } from "react";
import { ui } from "../../../constants/theme/styles";
import { useToggle } from "../../hooks/shared/useToggle";
import { colors } from "../../../constants/theme/colors";

interface DropdownMenuProps {
  label: string;
  items: { label: string; value: string; icon?: (color: string) => ReactNode }[];
  value: string | null;
  onChange: (value: string) => void;
  labelClassName?: string;
  itemLabelClassName?: string;
  selectedItemLabelClassName?: string;
}

export const DropdownMenu = ({
  label,
  items,
  value,
  onChange,
  labelClassName,
  itemLabelClassName,
  selectedItemLabelClassName,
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
    `${itemLabelClassName ?? ui.filter.dropdownItemLabel} ${val === value ? selectedItemLabelClassName ?? ui.filter.dropdownItemLabelActive : ""}`;

  return (
    <View className={ui.filter.menuField}>
      <Text className={labelClassName ?? ui.authForm.label}>{label}</Text>
      <View className={open ? ui.filter.filterField : undefined}>
        <Pressable
          onPress={toggle}
          className={open ? ui.filter.filterHeader : ui.filter.filterButton}
        >
          {selectedItem?.icon && <View>{selectedItem.icon(colors.iconSecondary)}</View>}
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
                {item.icon && (
                  <View>
                    {item.icon(
                      item.value === value
                        ? colors.iconOnAccent
                        : colors.iconSecondary,
                    )}
                  </View>
                )}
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
