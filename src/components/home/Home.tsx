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
  const { username, logout } = useContext(AuthContext);
  return (
    <>
      <View className={ui.headerButton}>
        <TouchableOpacity>
          <Ionicons name="person-circle-outline" size={40} color="black" />
        </TouchableOpacity>
        <TouchableOpacity onPress={logout}>
          <MaterialCommunityIcons name="logout" size={40} color="black" />
        </TouchableOpacity>
      </View>
      <View className={ui.container}>
        <Text className={ui.h1}>
          {t("home.helloUser", { username: username })}
        </Text>
        <AppButton
          bg="bg-buttonBgPurple"
          size="w-80 h-40"
          label={t("home.menuMachine")}
          onPress={() => router.navigate("/menus")}
          icon={<FontAwesome5 name="cogs" size={50} color="white" />}
        />
        <AppButton
          bg="bg-buttonBgGreen"
          size="w-80 h-40"
          label={t("home.myFoodDairy")}
          onPress={() => router.navigate("/users/food-dairy")}
          icon={<FontAwesome5 name="book" size={50} color="white" />}
        />
        <AppButton
          bg="bg-buttonBgBlue"
          size="w-80 h-40"
          label={t("home.myRecipes")}
          onPress={() => router.navigate("/users/recipes")}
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
