import { Text, TouchableOpacity, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { router } from "expo-router";
import { ui } from "../../../constants/theme/styles";
import { colors } from "../../../constants/theme/colors";

const GenerateMenuCard = () => {
  const { t } = useTranslation();

  return (
    <TouchableOpacity
      className={ui.home.generateCard}
      onPress={() => router.navigate("/menu/filter")}
    >
      <View className={ui.home.generateIconBox}>
        <MaterialCommunityIcons
          name="sync"
          size={22}
          color={colors.textAnalyse}
        />
      </View>
      <View className={ui.home.generateBody}>
        <Text className={ui.home.generateTitle}>
          {t("home.generateWeekMenus")}
        </Text>
        <Text className={ui.home.generateSubtitle}>
          {t("home.generateWeekSubtitle")}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default GenerateMenuCard;
