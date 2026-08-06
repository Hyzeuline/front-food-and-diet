import { colors } from "../../../constants/theme/colors";
import { Text, TouchableOpacity, View } from "react-native";
import AppButton from "../shared/AppButton";
import { useTranslation } from "react-i18next";
import { router } from "expo-router";
import { useContext } from "react";
import { AuthContext } from "../../contexts/AuthContext";
import {
  FontAwesome5,
  MaterialCommunityIcons,
  Ionicons,
} from "@expo/vector-icons";
import { ui } from "../../../constants/theme/styles";
import { useQueryClient } from "@tanstack/react-query";
import { type DayResponse } from "../../types/menu";

export const Home = () => {
  const { t } = useTranslation();
  const { user, logout } = useContext(AuthContext);
  const queryClient = useQueryClient();

  const navigateToMenu = () => {
    const menu = queryClient.getQueryData<DayResponse[]>(["menu", user?.id]);
    router.navigate(menu && menu.length > 0 ? "/menu/list" : "/menu/filter");
  };

  return (
    <>
      <View className={ui.home.headerButton}>
        <TouchableOpacity onPress={() => router.navigate("/profil")}>
          <Ionicons
            name="person-circle-outline"
            size={40}
            color={colors.iconPrimary}
          />
        </TouchableOpacity>
        <TouchableOpacity onPress={logout}>
          <MaterialCommunityIcons
            name="logout"
            size={40}
            color={colors.iconPrimary}
          />
        </TouchableOpacity>
      </View>
      <View className={ui.common.container}>
        <Text className={ui.common.h1}>
          {t("home.helloUser", { username: user?.username })}
        </Text>
        <AppButton
          className={`bg-buttonBgPurple ${ui.home.homePageButton}`}
          label={t("home.menuMachine")}
          onPress={navigateToMenu}
          icon={
            <MaterialCommunityIcons name="chef-hat" size={60} color="white" />
          }
        />
        <AppButton
          className={`bg-buttonBgGreen ${ui.home.homePageButton}`}
          label={t("home.myFoodDairy")}
          onPress={() => router.navigate("/(tabs)/diary")}
          icon={<FontAwesome5 name="book" size={50} color="white" />}
        />
        {/* <AppButton
          className={`bg-buttonBgBlue ${ui.home.homePageButton}`}
          label={t("home.myRecipes")}
          onPress={() => router.navigate("/user/recipes")}
          icon={
            <MaterialCommunityIcons
              name="food-apple-outline"
              size={50}
              color="white"
            />
          }
        /> */}
      </View>
    </>
  );
};
