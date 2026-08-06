import { Modal, Pressable, ScrollView, Text, View } from "react-native";
import { useTranslation } from "react-i18next";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { ui } from "../../../constants/theme/styles";
import { colors } from "../../../constants/theme/colors";
import { parseAnalysisLines } from "../../utils/diary/parseAnalysisLines";

interface AnalysisBottomSheetProps {
  isVisible: boolean;
  analysis: string;
  onClose: () => void;
}

const AnalysisBottomSheet = ({
  isVisible,
  analysis,
  onClose,
}: AnalysisBottomSheetProps) => {
  const { t } = useTranslation();

  return (
    <Modal visible={isVisible} transparent onRequestClose={onClose}>
      <Pressable className={ui.diary.sheetBackdrop} onPress={onClose}>
        <Pressable className={ui.diary.sheetPanel} onPress={() => {}}>
          <View className={ui.diary.sheetHeader}>
            <MaterialCommunityIcons
              name="robot-happy-outline"
              size={24}
              color={colors.iconPrimary}
            />
            <Text className={ui.diary.sheetTitle}>
              {t("diary.analysisTitle")}
            </Text>
            <Pressable onPress={onClose} testID="close-analysis">
              <Ionicons name="close" size={28} color={colors.textAnalyse} />
            </Pressable>
          </View>
          <ScrollView showsVerticalScrollIndicator={false}>
            <View className={ui.diary.sheetContent}>
              {parseAnalysisLines(analysis).map((line, index) =>
                line.isBullet ? (
                  <View
                    key={`${index}-${line.text}`}
                    className={ui.diary.sheetBulletRow}
                  >
                    <Text className={ui.diary.sheetText}>•</Text>
                    <Text className={`${ui.diary.sheetText} flex-1`}>
                      {line.text}
                    </Text>
                  </View>
                ) : (
                  <Text
                    key={`${index}-${line.text}`}
                    className={ui.diary.sheetText}
                  >
                    {line.text}
                  </Text>
                )
              )}
            </View>
          </ScrollView>
        </Pressable>
      </Pressable>
    </Modal>
  );
};

export default AnalysisBottomSheet;
