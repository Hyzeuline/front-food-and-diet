import { Redirect } from "expo-router";

const MenuIndex = () => {
  const hasMenus = false; // TODO: remplacer par ton vrai check (store, AsyncStorage...)

  if (hasMenus) {
    return <Redirect href="/menu/list" />;
  }

  return <Redirect href="/menu/filter" />;
};

export default MenuIndex;
