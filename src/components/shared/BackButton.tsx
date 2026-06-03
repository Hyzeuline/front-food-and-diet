import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import { TouchableOpacity } from "react-native";

export const BackButton = () => {
  const back = () => router.back();
  return (
    <TouchableOpacity onPress={back}>
      <Ionicons name="chevron-back" size={50} color="black" />
    </TouchableOpacity>
  );
};
