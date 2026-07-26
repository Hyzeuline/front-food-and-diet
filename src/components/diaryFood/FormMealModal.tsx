import { Text, TextInput, View } from "react-native";
import { useTranslation } from "react-i18next";
import AppModal from "../shared/AppModal";
import DatePicker from "../shared/DatePicker";
import { DropdownMenu } from "../shared/DropdownMenu";
import MealPhotoField from "./MealPhotoField";
import { ui } from "../../../constants/theme/styles";
import { colors } from "../../../constants/theme/colors";
import { useMealTypes } from "../../hooks/diaryFood/useMealTypes";

interface FormMealModalProps {
  isVisible: boolean;
  isEditing?: boolean;
  date: Date;
  onDateChange: (date: Date) => void;
  mealType: string | null;
  onMealTypeChange: (value: string) => void;
  description: string;
  onDescriptionChange: (value: string) => void;
  photos: string[];
  onAddPhoto: (photo: string) => void;
  onRemovePhoto: (photo: string) => void;
  onCancel: () => void;
  onConfirm: () => void;
  isPending?: boolean;
  errorMessage?: string | null;
}

const FormMealModal = ({
  isVisible,
  isEditing,
  date,
  onDateChange,
  mealType,
  onMealTypeChange,
  description,
  onDescriptionChange,
  photos,
  onAddPhoto,
  onRemovePhoto,
  onCancel,
  onConfirm,
  isPending,
  errorMessage,
}: FormMealModalProps) => {
  const { t } = useTranslation();
  const mealTypes = useMealTypes();

  return (
    <AppModal
      isVisible={isVisible}
      title={isEditing ? t("diary.editMealTitle") : t("diary.createMealTitle")}
      onCancel={onCancel}
      onConfirm={onConfirm}
      isPending={isPending}
      contentStyle="bg-background"
      scrollable
    >
      <DatePicker
        label={t("diary.selectDate")}
        value={date}
        onChange={onDateChange}
      />
      <DropdownMenu
        label={t("diary.selectMealType")}
        items={mealTypes}
        value={mealType}
        onChange={onMealTypeChange}
      />
      <View className={ui.diary.formSection}>
        <Text className={ui.common.h3}>{t("diary.mealDescriptionLabel")}</Text>
        <TextInput
          className={ui.diary.descriptionInput}
          value={description}
          onChangeText={onDescriptionChange}
          placeholder={t("diary.mealDescriptionPlaceholder")}
          placeholderTextColor={colors.iconSecondary}
          multiline
          textAlignVertical="top"
        />
      </View>
      <MealPhotoField
        photos={photos}
        onAddPhoto={onAddPhoto}
        onRemovePhoto={onRemovePhoto}
      />
      {errorMessage && (
        <Text className={ui.diary.formError}>{errorMessage}</Text>
      )}
    </AppModal>
  );
};

export default FormMealModal;
