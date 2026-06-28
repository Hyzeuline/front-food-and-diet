import { Redirect } from "expo-router";
import { useContext } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { type DayResponse } from "../../../src/types/menu";
import { AuthContext } from "../../../src/contexts/AuthContext";

const MenuIndex = () => {
  const queryClient = useQueryClient();
  const { user } = useContext(AuthContext);
  const menu = queryClient.getQueryData<DayResponse[]>(["menu", user?.id]);

  return <Redirect href={menu && menu.length > 0 ? "/menu/list" : "/menu/filter"} />;
};

export default MenuIndex;
