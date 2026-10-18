import { useContext, useState } from "react";
import { View } from "react-native";
import { useTranslation } from "react-i18next";
import { AuthContext } from "../../contexts/AuthContext";
import { useDiaryDateNavigation } from "../../hooks/diaryFood/useDiaryDateNavigation";
import { useDiaryEntries } from "../../hooks/diaryFood/useDiaryEntries";
import { useDeleteMeal } from "../../hooks/diaryFood/useDeleteMeal";
import { type DiaryEntry } from "../../types/diary";
import { ui } from "../../../constants/theme/styles";
import { HeaderDiary } from "./HeaderDiary";
import { DateListDiary } from "./DateListDiary";
import { ListDiary } from "./ListDiary";
import FormMealModal from "./FormMealModal";
import DeleteMealModal from "./DeleteMealModal";
import { useFormMealModal } from "../../hooks/diaryFood/useFormMealModal";

export const Diary = () => {
  const { user } = useContext(AuthContext);
  const { i18n } = useTranslation();

  const { days, selectedDate, selectDate, isSelected, panHandlers } =
    useDiaryDateNavigation(i18n.language);

  const { data: entries } = useDiaryEntries(user?.id ?? undefined, selectedDate);

  const formMeal = useFormMealModal();
  const { mutate: deleteMeal, isPending: isDeleting } = useDeleteMeal();
  const [entryToDelete, setEntryToDelete] = useState<DiaryEntry | null>(null);

  const handleConfirmDelete = () => {
    if (!entryToDelete) return;
    deleteMeal(entryToDelete.id, { onSettled: () => setEntryToDelete(null) });
  };

  return (
    <View className={ui.menus.wrapper}>
      <HeaderDiary onOpenFormMealModal={() => formMeal.open(selectedDate)} />
      <DateListDiary
        days={days}
        selectedDate={selectedDate}
        isSelected={isSelected}
        onSelect={selectDate}
        panHandlers={panHandlers}
      />
      <ListDiary
        entries={entries}
        panHandlers={panHandlers}
        onAddMeal={() => formMeal.open(selectedDate)}
        onEdit={formMeal.openForEdit}
        onDelete={setEntryToDelete}
      />
      <FormMealModal
        isVisible={formMeal.isVisible}
        isEditing={formMeal.isEditing}
        date={formMeal.date}
        onDateChange={formMeal.setDate}
        mealType={formMeal.mealType}
        onMealTypeChange={formMeal.setMealType}
        description={formMeal.description}
        onDescriptionChange={formMeal.setDescription}
        photos={formMeal.photos}
        onAddPhotos={formMeal.addPhotos}
        onRemovePhoto={formMeal.removePhoto}
        onCancel={formMeal.close}
        onConfirm={formMeal.confirm}
        isPending={formMeal.isPending}
        errorMessage={formMeal.errorMessage}
      />
      <DeleteMealModal
        isVisible={!!entryToDelete}
        onCancel={() => setEntryToDelete(null)}
        onConfirm={handleConfirmDelete}
        isPending={isDeleting}
      />
    </View>
  );
};
