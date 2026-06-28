import { Text, View, Pressable, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { ReactNode } from "react";
import { ui } from "../../../constants/theme/styles";
import { useToggle } from "../../hooks/shared/useToggle";

interface MultiSelectMenuProps {
  label: string;
  emptyLabel?: string;
  items: { label: string; value: string; icon?: ReactNode }[];
  values: string[];
  onChange: (values: string[]) => void;
  onClear?: () => void;
}

export const MultiSelectMenu = ({
  label,
  emptyLabel,
  items,
  values,
  onChange,
  onClear,
}: MultiSelectMenuProps) => {
  const [open, toggle] = useToggle(false);

  const hasValues = values.length > 0;

  const toggleItem = (val: string) =>
    onChange(
      values.includes(val) ? values.filter(v => v !== val) : [...values, val],
    );

  const handleClear = onClear ?? (() => onChange([]));
  const chevronIcon = open ? "chevron-up" : "chevron-down";

  const selectedLabel =
    values.length === 1 ? items.find(i => i.value === values[0])?.label : undefined;

  const buttonLabel = !hasValues ? (emptyLabel ?? label) : (selectedLabel ?? label);

  return (
    <View className={ui.filter.filterSection}>
      <Text className={ui.common.h3}>{label}</Text>
      <View>
        <Pressable onPress={toggle} className={ui.filter.filterButton}>
          <Text className={`${ui.common.h4} flex-1`}>{buttonLabel}</Text>
          {hasValues && (
            <View className={ui.filter.badgeWrapper}>
              <View className={ui.filter.badgeBg}>
                <Text className={ui.filter.badge}>{values.length}</Text>
              </View>
              <Pressable onPress={handleClear}>
                <Ionicons name="close-circle" size={22} color="black" />
              </Pressable>
            </View>
          )}
          <Ionicons
            name={chevronIcon}
            size={16}
            color="gray"
          />
        </Pressable>
        {open && (
          <View className={`${ui.filter.dropDown} max-h-52`}>
            <ScrollView nestedScrollEnabled>
              {items.map(item => {
                const selected = values.includes(item.value);
                return (
                  <Pressable
                    key={item.value}
                    onPress={() => toggleItem(item.value)}
                    className={`${ui.filter.dropDownItem} ${selected ? "bg-buttonBgGreen" : "bg-buttonBgWhite"}`}
                  >
                    {item.icon && <View>{item.icon}</View>}
                    <Text
                      className={`${ui.common.h3} flex-1 ${selected ? "text-white" : ""}`}
                    >
                      {item.label}
                    </Text>
                    {selected && (
                      <Ionicons name="checkmark" size={18} color="white" />
                    )}
                  </Pressable>
                );
              })}
            </ScrollView>
          </View>
        )}
      </View>
    </View>
  );
};
