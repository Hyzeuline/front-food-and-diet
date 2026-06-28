import { useTranslation } from "react-i18next";
import { Text, View } from "react-native";
import { ui } from "../../../../constants/theme/styles";
import AppButton from "../../shared/AppButton";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { DietMenu } from "./DietMenu";
import { AllergiesMenu } from "./AllergiesMenu";
import { useGenerateMenu } from "../../../hooks/menus/useGenerateMenu";
import { useUpdateDietAllergies } from "../../../hooks/menus/useUpdateDietAllergies";

export const Filter = () => {
  const { t } = useTranslation();
  const { mutate: generateMenu, isPending } = useGenerateMenu();
  const { mutateAsync: updateDietAllergiesAsync, isPending: isUpdating } =
    useUpdateDietAllergies();

  const handleGenerate = async () => {
    try {
      await updateDietAllergiesAsync();
      generateMenu();
    } catch {
      // onError in useUpdateDietAllergies handles the error toast
    }
  };

  return (
    <View className={`${ui.common.container} gap-[100px]`}>
      <Text className={ui.common.h1}>{t("menus.enterFilters")}</Text>
      <View className={ui.common.containerForm}>
        <DietMenu />
        <AllergiesMenu />
      </View>
      <AppButton
        distinctStyle="bg-white border-2 border-black flex-row-reverse gap-4"
        label={t("menus.generate")}
        onPress={handleGenerate}
        disabled={isPending || isUpdating}
        icon={
          <MaterialCommunityIcons name="chef-hat" size={40} color="black" />
        }
      />
    </View>
  );
};
