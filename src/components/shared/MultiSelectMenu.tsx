import { Text, View, Pressable, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useState, ReactNode } from "react";
import { ui } from "../../../constants/theme/styles";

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
  const [open, setOpen] = useState(false);

  const toggle = (val: string) => {
    if (values.includes(val)) {
      onChange(values.filter(v => v !== val));
    } else {
      onChange([...values, val]);
    }
  };

  const buttonLabel =
    values.length === 0
      ? (emptyLabel ?? label)
      : values.length === 1
        ? (items.find(item => item.value === values[0])?.label ?? label)
        : label;

  return (
    <View className={ui.filterSection}>
      <Text className={ui.h2}>{label}</Text>
      <View>
        <Pressable onPress={() => setOpen(!open)} className={ui.languageButton}>
          <Text className={`${ui.h3} flex-1`}>{buttonLabel}</Text>
          {values.length >= 1 && (
            <View className="flex-row items-center gap-2 mr-2">
              <View className="bg-buttonBgGreen rounded-full w-8 h-8 items-center justify-center">
                <Text className="text-textMain text-sm font-quicksand-bold">
                  {values.length}
                </Text>
              </View>
              <Pressable onPress={() => (onClear ? onClear() : onChange([]))}>
                <Ionicons name="close-circle" size={22} color="black" />
              </Pressable>
            </View>
          )}
          <Ionicons
            name={open ? "chevron-up" : "chevron-down"}
            size={16}
            color="gray"
          />
        </Pressable>
        {open && (
          <View className={`${ui.dropDown} max-h-52`}>
            <ScrollView nestedScrollEnabled>
              {items.map(item => {
                const selected = values.includes(item.value);
                return (
                  <Pressable
                    key={item.value}
                    onPress={() => toggle(item.value)}
                    className={`flex-row items-center gap-3 px-4 py-3 ${selected ? "bg-buttonBgGreen" : "bg-buttonBgWhite"}`}
                  >
                    {item.icon && <View>{item.icon}</View>}
                    <Text
                      className={`${ui.h3} flex-1 ${selected ? "text-white" : ""}`}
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
