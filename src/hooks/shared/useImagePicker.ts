import * as ImagePicker from "expo-image-picker";
import * as ImageManipulator from "expo-image-manipulator";
import { useTranslation } from "react-i18next";
import { useSnackBar } from "./useSnackBar";

const GALLERY_OPTIONS: ImagePicker.ImagePickerOptions = {
  mediaTypes: ["images"],
  allowsMultipleSelection: true,
  quality: 0.5,
};

const CAMERA_OPTIONS: ImagePicker.ImagePickerOptions = {
  mediaTypes: ["images"],
  allowsEditing: true,
  quality: 0.5,
};

const MAX_WIDTH = 1024;
const COMPRESSION = 0.5;

const compressImage = async (uri: string): Promise<string> => {
  const result = await ImageManipulator.manipulateAsync(
    uri,
    [{ resize: { width: MAX_WIDTH } }],
    { compress: COMPRESSION, format: ImageManipulator.SaveFormat.JPEG },
  );
  return result.uri;
};

export const useImagePicker = () => {
  const { t } = useTranslation();
  const { showError } = useSnackBar();

  const pickFromGallery = async (maxCount = 3): Promise<string[]> => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      showError(t("diary.permissionDenied"));
      return [];
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      ...GALLERY_OPTIONS,
      selectionLimit: maxCount,
    });
    if (result.canceled) return [];
    return Promise.all(result.assets.map(asset => compressImage(asset.uri)));
  };

  const takePhoto = async (): Promise<string | undefined> => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      showError(t("diary.permissionDenied"));
      return undefined;
    }
    const result = await ImagePicker.launchCameraAsync(CAMERA_OPTIONS);
    const uri = result.canceled ? undefined : result.assets[0]?.uri;
    return uri ? compressImage(uri) : undefined;
  };

  return { pickFromGallery, takePhoto };
};
