import { Text, View } from "react-native";
import { useTranslation } from "react-i18next";
import { ui } from "../../../constants/theme/styles";
import { colors } from "../../../constants/theme/colors";
import ProgressRing from "./ProgressRing";
import { useMealProgressToday } from "../../hooks/home/useMealProgressToday";
import { useDailyNutrition } from "../../hooks/home/useDailyNutrition";
import { BALANCE_BADGE } from "../../utils/home/getBalanceLabel";

const NutritionCard = () => {
  const { t } = useTranslation();
  const { logged, total } = useMealProgressToday();
  const { label } = useDailyNutrition();

  const badge = label ? BALANCE_BADGE[label] : null;

  return (
    <View className={ui.home.nutritionCard}>
      <ProgressRing
        progress={logged / total}
        color={colors.textAccent}
        trackColor={colors.ringTrack}
        size={128}
      >
        <Text className={ui.home.nutritionCount}>
          {logged}/{total}
        </Text>
        <Text className={ui.home.nutritionUnit}>{t("home.mealsUnit")}</Text>
      </ProgressRing>
      <Text className={ui.home.nutritionSubtitle}>
        {t("home.recordedToday")}
      </Text>

      <View
        className={`${ui.home.balanceBadge} ${badge ? badge.bg : "bg-background"}`}
      >
        <Text
          className={`${ui.home.balanceBadgeLabel} ${badge ? badge.text : "text-textMuted"}`}
        >
          {badge
            ? `${t("home.balance")} : ${t(badge.key)}`
            : t("home.noBalance")}
        </Text>
      </View>
    </View>
  );
};

export default NutritionCard;
