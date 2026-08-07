import { TouchableOpacity, View } from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useContext } from "react";
import { AuthContext } from "../../contexts/AuthContext";
import { ui } from "../../../constants/theme/styles";
import { colors } from "../../../constants/theme/colors";

const HomeHeader = () => {
  const { logout } = useContext(AuthContext);

  return (
    <View className={ui.home.headerButton}>
      <TouchableOpacity onPress={() => router.navigate("/profil")}>
        <Ionicons name="person-outline" size={28} color={colors.iconPrimary} />
      </TouchableOpacity>
      <TouchableOpacity onPress={logout}>
        <MaterialCommunityIcons
          name="logout"
          size={28}
          color={colors.iconPrimary}
        />
      </TouchableOpacity>
    </View>
  );
};

export default HomeHeader;
