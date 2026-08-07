import { useTranslation } from "react-i18next";
import Entypo from "@expo/vector-icons/Entypo";
import { colors } from "../../../constants/theme/colors";
import { ui } from "../../../constants/theme/styles";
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
      icon={<Entypo name="plus" size={30} color={colors.iconOnAccent} />}
      iconBadgeBg="bg-buttonBgGreen"
      onCancel={onCancel}
      onConfirm={onConfirm}
      isPending={isPending}
    >
      <DatePicker
        label={t("diary.selectDate")}
        labelClassName={ui.filter.fieldLabel}
        value={selectedDate}
        onChange={onDateChange}
      />
      <DropdownMenu
        label={t("diary.selectMealType")}
        labelClassName={ui.filter.fieldLabel}
        items={mealTypes}
        value={mealType}
        onChange={onMealTypeChange}
      />
    </AppModal>
  );
};

export default AddToDiaryModal;
