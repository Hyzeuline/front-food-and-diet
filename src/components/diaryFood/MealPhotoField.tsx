import { Image, Pressable, Text, View } from "react-native";
import { useTranslation } from "react-i18next";
import { Ionicons } from "@expo/vector-icons";
import { ui } from "../../../constants/theme/styles";
import { colors } from "../../../constants/theme/colors";
import { useImagePicker } from "../../hooks/shared/useImagePicker";
import { useVisibleModal } from "../../hooks/shared/useVisibleModal";
import { MAX_MEAL_PHOTOS } from "../../hooks/diaryFood/useFormMealModal";

interface MealPhotoFieldProps {
  photos: string[];
  onAddPhoto: (photo: string) => void;
  onRemovePhoto: (photo: string) => void;
}

const MealPhotoField = ({
  photos,
  onAddPhoto,
  onRemovePhoto,
}: MealPhotoFieldProps) => {
  const { t } = useTranslation();
  const { pickFromGallery, takePhoto } = useImagePicker();
  const {
    isVisible: chooserOpen,
    open: openChooser,
    close: closeChooser,
  } = useVisibleModal();

  const handleGallery = async () => {
    const uri = await pickFromGallery();
    if (uri) {
      onAddPhoto(uri);
      closeChooser();
    }
  };

  const handleCamera = async () => {
    const uri = await takePhoto();
    if (uri) {
      onAddPhoto(uri);
      closeChooser();
    }
  };

  const photoCount = photos.length;

  const subtitle =
    photoCount === 0
      ? undefined
      : `${photoCount} ${
          photoCount > 1 ? t("diary.photoPlural") : t("diary.photoSingular")
        }`;

  const canAddMore = photoCount < MAX_MEAL_PHOTOS;
  const showChooser = canAddMore && (photoCount === 0 || chooserOpen);

  return (
    <View className={ui.diary.formSection}>
      <Text className={ui.common.h3}>{t("diary.addPhotoTitle")}</Text>
      {subtitle && (
        <Text className={ui.diary.photoSubtitle}>{subtitle}</Text>
      )}

      {photoCount > 0 && (
        <View className={ui.diary.photoThumbRow}>
          {photos.map(uri => (
            <View key={uri} className={ui.diary.photoThumbWrapper}>
              <View className={ui.diary.photoThumb}>
                <Image
                  testID="meal-photo"
                  source={{ uri }}
                  className={ui.diary.photoThumbImage}
                  resizeMode="cover"
                />
              </View>
              <Pressable
                className={ui.diary.photoRemoveBadge}
                onPress={() => onRemovePhoto(uri)}
              >
                <Ionicons
                  name="close-circle"
                  size={22}
                  color={colors.iconPrimary}
                />
              </Pressable>
            </View>
          ))}
          {canAddMore && (
            <Pressable
              className={ui.diary.photoAddTile}
              onPress={openChooser}
            >
              <Ionicons name="add" size={28} color={colors.iconSecondary} />
            </Pressable>
          )}
        </View>
      )}

      {showChooser && (
        <View className={ui.diary.photoChooser}>
          <Ionicons name="camera-outline" size={28} color={colors.iconSecondary} />
          <Text className={ui.diary.photoChooserText}>
            {t("diary.galleryOrCamera")}
          </Text>
          <View className={ui.diary.photoSourceRow}>
            <Pressable
              className={ui.diary.photoSourceBtn}
              onPress={handleGallery}
            >
              <Ionicons
                name="image-outline"
                size={20}
                color={colors.iconPrimary}
              />
              <Text className={ui.diary.photoSourceBtnLabel}>
                {t("diary.gallery")}
              </Text>
            </Pressable>
            <Pressable
              className={ui.diary.photoSourceBtn}
              onPress={handleCamera}
            >
              <Ionicons
                name="camera-outline"
                size={20}
                color={colors.iconPrimary}
              />
              <Text className={ui.diary.photoSourceBtnLabel}>
                {t("diary.photo")}
              </Text>
            </Pressable>
          </View>
        </View>
      )}
    </View>
  );
};

export default MealPhotoField;
