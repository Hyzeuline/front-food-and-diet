import { useState, useContext } from "react";
import { useQuery } from "@tanstack/react-query";
import { View } from "react-native";
import { useTranslation } from "react-i18next";
import { useMenuDateNavigation } from "../../hooks/menus/useMenuDateNavigation";
import { useDiaryModal } from "../../hooks/menus/useDiaryModal";
import { type DayResponse } from "../../types/menu";
import { HeaderMenu } from "./HeaderMenu";
import { DateList } from "./DateList";
import { ListMenu } from "./ListMenu";
import { FilterModal } from "./FilterModal";
import { ui } from "../../../constants/theme/styles";
import { RegenerateModal } from "./RegenerateModal";
import { AuthContext } from "../../contexts/AuthContext";
import { useVisibleModal } from "../../hooks/shared/useVisibleModal";
import AddToDiaryModal from "../diaryFood/AddToDiaryModal";

export const Menus = () => {
  const { user } = useContext(AuthContext);
  const { i18n } = useTranslation();
  const lang = i18n.language;

  const { data: menu } = useQuery<DayResponse[]>({
    queryKey: ["menu", user?.id],
    queryFn: () => [],
    enabled: false,
    staleTime: Infinity,
  });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedDay = menu?.[selectedIndex];

  const filterModal = useVisibleModal();
  const regenerateModal = useVisibleModal();
  const diaryModal = useDiaryModal(lang);

  const { panHandlers } = useMenuDateNavigation(setSelectedIndex);

  return (
    <View className={ui.menus.wrapper}>
      <HeaderMenu
        onOpenRegenerateModal={regenerateModal.open}
        onOpenFilterModal={filterModal.open}
      />
      <DateList selectedIndex={selectedIndex} onSelect={setSelectedIndex} />
      <ListMenu
        selectedDay={selectedDay}
        panHandlers={panHandlers}
        onAddToDiary={(mealType) => selectedDay && diaryModal.open(mealType, selectedDay)}
      />
      <FilterModal isVisible={filterModal.isVisible} onCancel={filterModal.close} />
      <RegenerateModal
        isVisible={regenerateModal.isVisible}
        onCancel={regenerateModal.close}
      />
      <AddToDiaryModal
        isVisible={diaryModal.isVisible}
        selectedDate={diaryModal.date}
        onDateChange={diaryModal.setDate}
        mealType={diaryModal.mealType}
        onMealTypeChange={diaryModal.setMealType}
        onCancel={diaryModal.close}
        onConfirm={diaryModal.confirm}
        isPending={diaryModal.isPending}
      />
    </View>
  );
};
