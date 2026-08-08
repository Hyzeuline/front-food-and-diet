import { Redirect, Tabs, router } from "expo-router";
import { Text, View } from "react-native";
import { useTranslation } from "react-i18next";
import {
  Ionicons,
  MaterialCommunityIcons,
  FontAwesome5,
} from "@expo/vector-icons";
import { useContext } from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AuthContext } from "../../src/contexts/AuthContext";
import { tabScreenOptions, ui } from "../../constants/theme/styles";
import { useQueryClient } from "@tanstack/react-query";
import { type DayResponse } from "../../src/types/menu";

export default function Layout() {
  const { t } = useTranslation();
  const { isAuthenticated, isLoading, user } = useContext(AuthContext);
  const insets = useSafeAreaInsets();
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
        ...tabScreenOptions(insets),
        tabBarLabel: ({ focused, children }) => (
          <View className={ui.tabbar.labelWrap}>
            <Text
              className={focused ? ui.tabbar.labelActive : ui.tabbar.labelInactive}
            >
              {children}
            </Text>
            {focused && <View className={ui.tabbar.indicator} />}
          </View>
        ),
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: t("home.home"),
          tabBarIcon: ({ focused, color }) => (
            <Ionicons
              name={focused ? "home" : "home-outline"}
              size={24}
              color={color}
            />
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
            <MaterialCommunityIcons name="chef-hat" size={24} color={color} />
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
          tabBarIcon: ({ focused, color }) => (
            <Ionicons
              name={focused ? "person" : "person-outline"}
              size={24}
              color={color}
            />
          ),
        }}
      />
    </Tabs>
  );
}
