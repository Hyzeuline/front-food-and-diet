import { Text, View, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { ui } from "../../../constants/theme/styles";

interface DropdownMenuProps {
  label: string;
  items: { label: string; value: string }[];
  value: string | null;
  onChange: (value: string) => void;
  activeColor?: string;
}

export const DropdownMenu = ({ label, items, value, onChange, activeColor = "bg-buttonBgGreen" }: DropdownMenuProps) => {
  const [open, setOpen] = useState(false);

  const selectedLabel = items.find((item) => item.value === value)?.label;

  const handleSelect = (val: string) => {
    onChange(val);
    setOpen(false);
  };

  const itemClass = (val: string) =>
    `px-4 py-3 ${val === value ? activeColor : "bg-white"}`;

  const labelClass = (val: string) =>
    `${ui.h3} ${val === value ? "text-white" : ""}`;

  return (
    <View className={ui.filterSection}>
      <Text className={ui.h2}>{label}</Text>
      <View>
        <Pressable
          onPress={() => setOpen(!open)}
          className={ui.languageButton}
        >
          <Text className={ui.h3}>{selectedLabel ?? label}</Text>
          <Ionicons
            name={open ? "chevron-up" : "chevron-down"}
            size={16}
            color="gray"
          />
        </Pressable>
        {open && (
          <View className={ui.dropDown}>
            {items.map((item) => (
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
