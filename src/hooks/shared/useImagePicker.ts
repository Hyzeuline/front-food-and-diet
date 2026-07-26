import * as ImagePicker from "expo-image-picker";
import * as ImageManipulator from "expo-image-manipulator";
import { useTranslation } from "react-i18next";
import { useSnackBar } from "./useSnackBar";

const IMAGE_OPTIONS: ImagePicker.ImagePickerOptions = {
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

  const pickImage = async (
    requestPermission: () => Promise<ImagePicker.PermissionResponse>,
    launch: (
      options: ImagePicker.ImagePickerOptions,
    ) => Promise<ImagePicker.ImagePickerResult>,
  ): Promise<string | undefined> => {
    const permission = await requestPermission();
    if (!permission.granted) {
      showError(t("diary.permissionDenied"));
      return undefined;
    }

    const result = await launch(IMAGE_OPTIONS);
    const uri = result.canceled ? undefined : result.assets[0]?.uri;
    return uri ? compressImage(uri) : undefined;
  };

  const pickFromGallery = () =>
    pickImage(
      ImagePicker.requestMediaLibraryPermissionsAsync,
      ImagePicker.launchImageLibraryAsync,
    );

  const takePhoto = () =>
    pickImage(
      ImagePicker.requestCameraPermissionsAsync,
      ImagePicker.launchCameraAsync,
    );

  return { pickFromGallery, takePhoto };
};
