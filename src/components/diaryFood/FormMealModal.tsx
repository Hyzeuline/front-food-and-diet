import { Text, TextInput, View } from "react-native";
import { useTranslation } from "react-i18next";
import { Feather } from "@expo/vector-icons";
import Entypo from "@expo/vector-icons/Entypo";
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
  onAddPhotos: (photos: string[]) => void;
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
  onAddPhotos,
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
      icon={
        isEditing
          ? <Feather name="edit-2" size={24} color={colors.textAccent} />
          : <Entypo name="plus" size={28} color={colors.textAccent} />
      }
      onCancel={onCancel}
      onConfirm={onConfirm}
      isPending={isPending}
      contentStyle="bg-white pb-5"
      scrollable
    >
      {errorMessage && (
        <Text className={ui.diary.formError}>{errorMessage}</Text>
      )}
      <DatePicker
        label={t("diary.selectDate")}
        value={date}
        onChange={onDateChange}
        labelClassName={ui.diary.fieldLabel}
      />
      <DropdownMenu
        label={t("diary.selectMealType")}
        items={mealTypes}
        value={mealType}
        onChange={onMealTypeChange}
        labelClassName={ui.diary.fieldLabel}
        itemLabelClassName={ui.diary.dropdownItemLabel}
        selectedItemLabelClassName={ui.diary.dropdownItemLabelActive}
      />
      <View className={ui.diary.formSection}>
        <Text className={ui.diary.fieldLabel}>{t("diary.mealDescriptionLabel")}</Text>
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
        onAddPhotos={onAddPhotos}
        onRemovePhoto={onRemovePhoto}
      />
    </AppModal>
  );
};

export default FormMealModal;
