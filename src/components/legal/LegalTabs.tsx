import { useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { useTranslation } from "react-i18next";
import { ui } from "../../../constants/theme/styles";

type TSection = { heading: string; body: string };
type TDocKey = "terms" | "privacy" | "notice";

const DOCS: TDocKey[] = ["terms", "privacy", "notice"];

interface TProps {
  scrollMaxHeight: number;
}

interface TTabProps {
  doc: TDocKey;
  isActive: boolean;
  onPress: () => void;
}

const LegalTab = ({ doc, isActive, onPress }: TTabProps) => {
  const { t } = useTranslation();
  return (
    <TouchableOpacity
      testID={`legal-tab-${doc}`}
      className={`${ui.legal.tab} ${isActive ? ui.legal.tabActive : ui.legal.tabInactive}`}
      onPress={onPress}
    >
      <Text
        className={`${ui.legal.tabLabel} ${isActive ? ui.legal.tabLabelActive : ui.legal.tabLabelInactive}`}
      >
        {t(`legal.tabs.${doc}`)}
      </Text>
    </TouchableOpacity>
  );
};

const LegalTabs = ({ scrollMaxHeight }: TProps) => {
  const { t } = useTranslation();
  const [active, setActive] = useState<TDocKey>("terms");

  const sections = t(`legal.${active}.sections`, { returnObjects: true });
  const sectionList = Array.isArray(sections) ? (sections as TSection[]) : [];

  return (
    <View>
      <View className={ui.legal.tabsRow}>
        {DOCS.map(doc => (
          <LegalTab
            key={doc}
            doc={doc}
            isActive={doc === active}
            onPress={() => setActive(doc)}
          />
        ))}
      </View>

      <ScrollView
        style={{ maxHeight: scrollMaxHeight }}
        contentContainerClassName={ui.legal.tabsContent}
        showsVerticalScrollIndicator
        keyboardShouldPersistTaps="handled"
      >
        <Text className={ui.legal.docTitle}>{t(`legal.${active}.title`)}</Text>
        <Text className={ui.legal.docMeta}>{t(`legal.${active}.effective`)}</Text>
        {sectionList.map((section, index) => (
          <View key={index} className={ui.legal.sectionBlock}>
            <Text className={ui.legal.sectionHeading}>{section.heading}</Text>
            <Text className={ui.legal.sectionBody}>{section.body}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

export default LegalTabs;
