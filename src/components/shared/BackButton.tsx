import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import { TouchableOpacity } from "react-native";
import { colors } from "../../../constants/theme/colors";

export const BackButton = () => {
  const back = () => router.back();
  return (
    <TouchableOpacity onPress={back}>
      <Ionicons name="chevron-back" size={36} color={colors.textMain} />
    </TouchableOpacity>
  );
};
