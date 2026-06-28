import { Redirect, Tabs, router } from "expo-router";
import { useTranslation } from "react-i18next";
import {
  Ionicons,
  MaterialCommunityIcons,
  FontAwesome5,
} from "@expo/vector-icons";
import { useContext } from "react";
import { AuthContext } from "../../src/contexts/AuthContext";
import { colors } from "../../constants/theme/colors";
import { useQueryClient } from "@tanstack/react-query";
import { type DayResponse } from "../../src/types/menu";

export default function Layout() {
  const { t } = useTranslation();
  const { isAuthenticated, isLoading, user } = useContext(AuthContext);
  const queryClient = useQueryClient();

  if (isLoading) return null;
  if (!isAuthenticated) return <Redirect href="/" />;

  const navigateToMenu = () => {
    const menu = queryClient.getQueryData<DayResponse[]>(["menu", user?.id]);
    router.navigate(menu && menu.length > 0 ? "/menu/list" : "/menu/filter");
  };

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.buttonBgGreen,
        tabBarInactiveTintColor: colors.textMain,
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: t("home.home"),
          tabBarStyle: { display: "none" },
          tabBarIcon: ({ color }) => (
            <Ionicons name="home-outline" size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="menu"
        listeners={{
          tabPress: e => {
            e.preventDefault();
            navigateToMenu();
          },
        }}
        options={{
          title: t("home.menus"),
          tabBarIcon: ({ color }) => (
            <MaterialCommunityIcons name="chef-hat" size={32} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="diary"
        options={{
          title: t("home.diary"),
          tabBarIcon: ({ color }) => (
            <FontAwesome5 name="book" size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="profil"
        options={{
          title: t("home.profil"),
          tabBarIcon: ({ color }) => (
            <Ionicons name="person-circle-outline" size={24} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
