import { useTranslation } from "react-i18next";
import { Text, View } from "react-native";
import { ui } from "../../../../constants/theme/styles";
import AppButton from "../../shared/AppButton";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { DietMenu } from "./DietMenu";
import { AllergiesMenu } from "./AllergiesMenu";
import { useGenerateMenu } from "../../../hooks/menus/useGenerateMenu";

export const Filter = () => {
  const { t } = useTranslation();
  const { mutate: generateMenu, isPending } = useGenerateMenu();

  return (
    <View className={`${ui.container} gap-[100px]`}>
      <Text className={ui.h1}>{t("menus.enterFilters")}</Text>
      <View className={ui.containerForm}>
        <DietMenu />
        <AllergiesMenu />
      </View>
      <AppButton
        distinctStyle="bg-white flex-row-reverse gap-4"
        label={t("menus.generate")}
        onPress={() => generateMenu()}
        disabled={isPending}
        icon={
          <MaterialCommunityIcons name="chef-hat" size={40} color="black" />
        }
      />
    </View>
  );
};
