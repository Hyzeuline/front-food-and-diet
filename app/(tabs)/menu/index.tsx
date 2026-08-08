import { Redirect } from "expo-router";
import { useContext } from "react";
import { useQuery, useIsRestoring } from "@tanstack/react-query";
import { type DayResponse } from "../../../src/types/menu";
import { AuthContext } from "../../../src/contexts/AuthContext";

const MenuIndex = () => {
  const { user } = useContext(AuthContext);
  const isRestoring = useIsRestoring();

  const { data: menu } = useQuery<DayResponse[]>({
    queryKey: ["menu", user?.id],
    queryFn: () => [],
    enabled: false,
    staleTime: Infinity,
  });

  if (isRestoring) return null;

  return <Redirect href={menu && menu.length > 0 ? "/menu/list" : "/menu/filter"} />;
};

export default MenuIndex;
