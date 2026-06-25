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

export const Home = () => {
  const { t } = useTranslation();
  const { user, logout } = useContext(AuthContext);

  return (
    <>
      <View className={ui.headerButton}>
        <TouchableOpacity onPress={() => router.navigate("/profil")}>
          <Ionicons name="person-circle-outline" size={40} color="black" />
        </TouchableOpacity>
        <TouchableOpacity onPress={logout}>
          <MaterialCommunityIcons name="logout" size={40} color="black" />
        </TouchableOpacity>
      </View>
      <View className={ui.container}>
        <Text className={ui.h1}>
          {t("home.helloUser", { username: user?.username })}
        </Text>
        <AppButton
          distinctStyle={`bg-buttonBgPurple ${ui.homePageButton}`}
          label={t("home.menuMachine")}
          onPress={() => router.navigate("/menu")}
          icon={
            <MaterialCommunityIcons name="chef-hat" size={60} color="white" />
          }
        />
        <AppButton
          distinctStyle={`bg-buttonBgGreen ${ui.homePageButton}`}
          label={t("home.myFoodDairy")}
          onPress={() => router.navigate("/user/food-dairy")}
          icon={<FontAwesome5 name="book" size={50} color="white" />}
        />
        <AppButton
          distinctStyle={`bg-buttonBgBlue ${ui.homePageButton}`}
          label={t("home.myRecipes")}
          onPress={() => router.navigate("/user/recipes")}
          icon={
            <MaterialCommunityIcons
              name="food-apple-outline"
              size={50}
              color="white"
            />
          }
        />
      </View>
    </>
  );
};
