import React from "react";
import { Text } from "react-native";

const mockIcon = ({ name }: { name: string }) => (
  <Text testID={`icon-${name}`}>{name}</Text>
);

module.exports = {
  Feather: mockIcon,
  Foundation: mockIcon,
  FontAwesome: mockIcon,
  FontAwesome5: mockIcon,
  FontAwesome6: mockIcon,
  Ionicons: mockIcon,
  MaterialCommunityIcons: mockIcon,
  Octicons: mockIcon,
};
