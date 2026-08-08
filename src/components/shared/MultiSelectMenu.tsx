import { colors } from "../../../constants/theme/colors";
import { Text, View, Pressable, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { ReactNode } from "react";
import { ui } from "../../../constants/theme/styles";
import { useToggle } from "../../hooks/shared/useToggle";

interface MultiSelectMenuProps {
  label: string;
  emptyLabel?: string;
  items: { label: string; value: string; icon?: (color: string) => ReactNode }[];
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
    values.length === 1
      ? items.find(i => i.value === values[0])?.label
      : undefined;

  const buttonLabel = !hasValues
    ? (emptyLabel ?? label)
    : (selectedLabel ?? label);

  return (
    <View className={ui.filter.filterSection}>
      <Text className={ui.filter.fieldLabel}>{label}</Text>
      <View className={open ? ui.filter.filterField : undefined}>
        <Pressable
          onPress={toggle}
          className={open ? ui.filter.filterHeader : ui.filter.filterButton}
        >
          <Text className={ui.filter.dropdownLabel}>{buttonLabel}</Text>
          {hasValues && (
            <View className={ui.filter.badgeWrapper}>
              <View className={ui.filter.badgeBg}>
                <Text className={ui.filter.badge}>{values.length}</Text>
              </View>
              <Pressable onPress={handleClear} className={ui.filter.badgeClose}>
                <Ionicons name="close" size={16} color={colors.iconOnAccent} />
              </Pressable>
            </View>
          )}
          <Ionicons name={chevronIcon} size={16} color={colors.iconSecondary} />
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
                    className={`${ui.filter.dropDownItem} ${selected ? ui.filter.dropdownItemActive : ui.filter.dropdownItemInactive}`}
                  >
                    {item.icon && (
                      <View>
                        {item.icon(
                          selected ? colors.iconOnAccent : colors.iconSecondary,
                        )}
                      </View>
                    )}
                    <Text
                      className={`${ui.filter.dropdownItemLabel} ${selected ? ui.filter.dropdownItemLabelActive : ""}`}
                    >
                      {item.label}
                    </Text>
                    {selected && (
                      <Ionicons
                        name="checkmark"
                        size={18}
                        color={colors.iconOnAccent}
                      />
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
