import { colors } from "../../../constants/theme/colors";
import {
  ActivityIndicator,
  Image,
  Pressable,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useTranslation } from "react-i18next";
import { Octicons, Feather } from "@expo/vector-icons";
import { ui } from "../../../constants/theme/styles";
import { MEAL_CONFIG } from "../../config/mealConfig";
import { type DiaryEntry } from "../../types/diary";
import { useAnalyzeMeal } from "../../hooks/diaryFood/useAnalyzeMeal";
import { useToggle } from "../../hooks/shared/useToggle";
import {
  BALANCE_BADGE,
  getBalanceLabel,
} from "../../utils/home/getBalanceLabel";
import Card from "../shared/Card";

type CardDiaryProps = {
  entry: DiaryEntry;
  onEdit: (entry: DiaryEntry) => void;
  onDelete: (entry: DiaryEntry) => void;
};

export const CardDiary = ({ entry, onEdit, onDelete }: CardDiaryProps) => {
  const { t } = useTranslation();
  const { mutate: analyzeMeal, isPending: isAnalyzing } = useAnalyzeMeal();
  const [analysisOpen, toggleAnalysis] = useToggle(false);
  const { iconCircleBg, icon, labelKey } = MEAL_CONFIG[entry.mealType];
  const label = entry.analysis ? getBalanceLabel(entry.analysis.score) : null;
  const badge = label ? BALANCE_BADGE[label] : null;
  const analysisSucceeded =
    entry.analysis != null && entry.analysis.score !== null;
  const analysisFailed = entry.analysis != null && entry.analysis.score === null;

  return (
    <Card
      icon={icon}
      iconCircleBg={iconCircleBg}
      title={t(labelKey)}
      headerRight={
        <View className={ui.diary.cardActions}>
          {!entry.analysis && (
            <TouchableOpacity
              className={`${ui.diary.actionCircle} ${ui.diary.editCircle}`}
              onPress={() => onEdit(entry)}
              accessibilityLabel={t("diary.edit")}
            >
              <Feather name="edit-2" size={18} color={colors.iconPrimary} />
            </TouchableOpacity>
          )}
          <TouchableOpacity
            className={`${ui.diary.actionCircle} ${ui.diary.deleteCircle}`}
            onPress={() => onDelete(entry)}
            accessibilityLabel={t("diary.delete")} // Obligatoire : bouton icône seul
          >
            <Feather name="trash-2" size={18} color={colors.iconPrimary} />
          </TouchableOpacity>
        </View>
      }
    >
      <View className={ui.common.cardContent}>
        {entry.description && (
          <Text className={`${ui.common.cardDishText} flex-1`}>
            {entry.description}
          </Text>
        )}
        {entry.photos.length > 0 && (
          <View className="flex-row gap-2">
            {entry.photos.map(uri => (
              <Image
                key={uri}
                source={{ uri }}
                className="w-16 h-16 rounded-lg"
                resizeMode="cover"
              />
            ))}
          </View>
        )}
      </View>
      {badge && (
        <View className={`${ui.diary.ratingBadge} ${badge.bg} self-start`}>
          <Text className={`${ui.diary.ratingBadgeLabel} ${badge.text}`}>
            {t(badge.key)}
          </Text>
        </View>
      )}
      {analysisSucceeded ? (
        <View className={ui.diary.analysisCard}>
          <Pressable
            className={ui.diary.analysisCardHeader}
            onPress={toggleAnalysis}
            accessibilityLabel={t("diary.advices")}
          >
            <Octicons
              name="sparkles-fill"
              size={18}
              color={colors.textAccent}
            />
            <Text className={ui.diary.analysisCardTitle}>
              {t("diary.advices")}
            </Text>
            <Feather
              name={analysisOpen ? "chevron-up" : "chevron-down"}
              size={20}
              color={colors.textAccent}
            />
          </Pressable>
          {analysisOpen && entry.analysis && (
            <View className={ui.diary.analysisCardBody}>
              {entry.analysis.advices.map((advice, index) => (
                <View
                  key={`${index}-${advice}`}
                  className={ui.diary.analysisBulletRow}
                >
                  <Text className={ui.diary.analysisCardText}>•</Text>
                  <Text className={`${ui.diary.analysisCardText} flex-1`}>
                    {advice}
                  </Text>
                </View>
              ))}
            </View>
          )}
        </View>
      ) : analysisFailed ? (
        <View className={ui.diary.analysisFailedBanner}>
          <Feather name="alert-triangle" size={18} color={colors.textError} />
          <Text className={ui.diary.analysisFailedText}>
            {t("diary.analysisFailed")}
          </Text>
        </View>
      ) : entry.fromMenu ? null : (
        <Pressable
          className={ui.diary.analysisBtn}
          onPress={() => analyzeMeal(entry.id)}
          disabled={isAnalyzing}
        >
          {isAnalyzing ? (
            <ActivityIndicator size="small" color={colors.iconOnAccent} />
          ) : (
            <Octicons
              name="sparkles-fill"
              size={20}
              color={colors.iconOnAccent}
            />
          )}
          <Text className={ui.diary.analysisBtnLabel}>
            {t("diary.analyzeMeal")}
          </Text>
        </Pressable>
      )}
    </Card>
  );
};
