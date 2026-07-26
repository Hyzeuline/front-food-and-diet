import { colors } from "../../../constants/theme/colors";
import { ActivityIndicator, Image, Pressable, Text, TouchableOpacity, View } from "react-native";
import { useTranslation } from "react-i18next";
import { Octicons, Feather } from "@expo/vector-icons";
import { ui } from "../../../constants/theme/styles";
import { MEAL_CONFIG } from "../../config/mealConfig";
import { type DiaryEntry } from "../../types/diary";
import { useAnalyzeMeal } from "../../hooks/diaryFood/useAnalyzeMeal";
import { useVisibleModal } from "../../hooks/shared/useVisibleModal";
import Card from "../shared/Card";
import AnalysisBottomSheet from "./AnalysisBottomSheet";

type CardDiaryProps = {
  entry: DiaryEntry;
  onEdit: (entry: DiaryEntry) => void;
  onDelete: (entry: DiaryEntry) => void;
};

export const CardDiary = ({ entry, onEdit, onDelete }: CardDiaryProps) => {
  const { t } = useTranslation();
  const {
    isVisible: isAnalysisOpen,
    open: openAnalysis,
    close: closeAnalysis,
  } = useVisibleModal();
  const { mutate: analyzeMeal, isPending: isAnalyzing } = useAnalyzeMeal();
  const { iconCircleBg, icon, labelKey } = MEAL_CONFIG[entry.mealType];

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
            accessibilityLabel={t("diary.delete")}
          >
            <Feather name="trash-2" size={18} color={colors.iconPrimary} />
          </TouchableOpacity>
        </View>
      }
    >
      <View className={ui.common.cardContent}>
        {entry.description && (
          <Text className={`${ui.common.cardDishText} flex-1`}>{entry.description}</Text>
        )}
        {entry.photos.length > 0 && (
          <View className="flex-row gap-2">
            {entry.photos.map((uri) => (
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
      {entry.analysis ? (
        <Pressable
          className={ui.diary.analysisBtn}
          onPress={openAnalysis}
        >
          <Octicons name="sparkles-fill" size={24} color="white" />
          <Text className={`${ui.diary.analysisBtnLabel} text-textMain`}>
            {t("diary.viewAnalysis")}
          </Text>
        </Pressable>
      ) : (
        <Pressable
          className={ui.diary.analysisBtn}
          onPress={() => analyzeMeal(entry.id)}
          disabled={isAnalyzing}
        >
          {isAnalyzing ? (
            <ActivityIndicator size="small" color="white" />
          ) : (
            <Octicons name="sparkles-fill" size={24} color="white" />
          )}
          <Text className={`${ui.diary.analysisBtnLabel} text-textAnalyse`}>
            {t("diary.analyzeMeal")}
          </Text>
        </Pressable>
      )}
      {entry.analysis && (
        <AnalysisBottomSheet
          isVisible={isAnalysisOpen}
          analysis={entry.analysis}
          onClose={closeAnalysis}
        />
      )}
    </Card>
  );
};
