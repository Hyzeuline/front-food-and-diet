import { useState, useContext } from "react";
import { useQuery } from "@tanstack/react-query";
import { View } from "react-native";
import { useMenuSwipe } from "../../hooks/menus/useMenuSwipe";
import { type DayResponse } from "../../types/menu";
import { HeaderMenu } from "./HeaderMenu";
import { DateList } from "./DateList";
import { ListMenu } from "./ListMenu";
import { FilterModal } from "./FilterModal";
import { ui } from "../../../constants/theme/styles";
import { RegenerateModal } from "./RegenerateModal";
import { AuthContext } from "../../contexts/AuthContext";

export const Menus = () => {
  const { user } = useContext(AuthContext);
  const { data: menu } = useQuery<DayResponse[]>({
    queryKey: ["menu", user?.id],
    queryFn: () => [],
    enabled: false,
    staleTime: Infinity,
  });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);
  const [isGenerateModalVisible, setIsGenerateModalVisible] = useState(false);
  const selectedDay = menu?.[selectedIndex];

  const { panHandlers } = useMenuSwipe(setSelectedIndex);

  return (
    <View className={ui.menus.wrapper}>
      <HeaderMenu
        onOpenRegenerateModal={() => setIsGenerateModalVisible(true)}
        onOpenFilterModal={() => setIsFilterModalVisible(true)}
      />
      <DateList selectedIndex={selectedIndex} onSelect={setSelectedIndex} />
      <ListMenu selectedDay={selectedDay} panHandlers={panHandlers} />
      <FilterModal
        isVisible={isFilterModalVisible}
        onCancel={() => setIsFilterModalVisible(false)}
      />
      <RegenerateModal
        isVisible={isGenerateModalVisible}
        onCancel={() => setIsGenerateModalVisible(false)}
      />
    </View>
  );
};
