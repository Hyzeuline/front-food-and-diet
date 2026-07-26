import { useTranslation } from "react-i18next";
import AppModal from "../shared/AppModal";
import { DropdownMenu } from "../shared/DropdownMenu";
import DatePicker from "../shared/DatePicker";
import { useMealTypes } from "../../hooks/diaryFood/useMealTypes";

interface AddToDiaryModalProps {
  isVisible: boolean;
  selectedDate: Date;
  onDateChange: (date: Date) => void;
  mealType: string | null;
  onMealTypeChange: (value: string) => void;
  onCancel: () => void;
  onConfirm: () => void;
  isPending?: boolean;
}

const AddToDiaryModal = ({
  isVisible,
  selectedDate,
  onDateChange,
  mealType,
  onMealTypeChange,
  onCancel,
  onConfirm,
  isPending,
}: AddToDiaryModalProps) => {
  const { t } = useTranslation();
  const mealTypes = useMealTypes();

  return (
    <AppModal
      isVisible={isVisible}
      title={t("diary.addToDiaryTitle")}
      onCancel={onCancel}
      onConfirm={onConfirm}
      isPending={isPending}
    >
      <DatePicker label={t("diary.selectDate")} value={selectedDate} onChange={onDateChange} />
      <DropdownMenu
        label={t("diary.selectMealType")}
        items={mealTypes}
        value={mealType}
        onChange={onMealTypeChange}
      />
    </AppModal>
  );
};

export default AddToDiaryModal;
