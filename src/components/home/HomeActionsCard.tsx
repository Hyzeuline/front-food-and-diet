import { Text, TouchableOpacity, View } from "react-native";
import { FontAwesome5, MaterialCommunityIcons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { router } from "expo-router";
import { useContext } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { AuthContext } from "../../contexts/AuthContext";
import { type DayResponse } from "../../types/menu";
import { ui } from "../../../constants/theme/styles";
import { colors } from "../../../constants/theme/colors";

const HomeActionsCard = () => {
  const { t } = useTranslation();
  const { user } = useContext(AuthContext);
  const queryClient = useQueryClient();

  const navigateToMenu = () => {
    const menu = queryClient.getQueryData<DayResponse[]>(["menu", user?.id]);
    router.navigate(menu && menu.length > 0 ? "/menu/list" : "/menu/filter");
  };

  return (
    <View className={ui.home.actionsRow}>
      <TouchableOpacity
        className={`${ui.home.actionCard} bg-cardGreenBg border-cardGreenBorder`}
        onPress={() => router.navigate("/(tabs)/diary")}
      >
        <FontAwesome5 name="book" size={22} color={colors.cardGreenBorder} />
        <Text className={`${ui.home.actionCardLabel} text-cardGreenBorder`}>
          {t("home.myFoodDairy")}
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        className={`${ui.home.actionCard} bg-iconBoxBg border-cardPurpleBorder`}
        onPress={navigateToMenu}
      >
        <MaterialCommunityIcons
          name="chef-hat"
          size={24}
          color={colors.cardPurpleBorder}
        />
        <Text className={`${ui.home.actionCardLabel} text-cardPurpleBorder`}>
          {t("home.menuMachine")}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default HomeActionsCard;
