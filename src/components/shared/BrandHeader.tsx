import { Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { ui } from "../../../constants/theme/styles";
import { colors } from "../../../constants/theme/colors";
import { useTranslation } from "react-i18next";

const BrandHeader = () => {
  const { t } = useTranslation();

  return (
    <View className={ui.welcome.titleWrapper}>
      <View className={ui.welcome.iconBox}>
        <MaterialCommunityIcons
          name="chef-hat"
          size={40}
          color={colors.textAccent}
        />
      </View>
      <Text className={ui.welcome.titlePrefix}>
        {t("authentification.welcomePrefix")}
      </Text>
      <Text className={ui.welcome.titleBrand} accessibilityRole="header">
        {t("authentification.brand")}
      </Text>
    </View>
  );
};

export default BrandHeader;
