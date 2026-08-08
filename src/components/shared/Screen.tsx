import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  View,
} from "react-native";
import { SafeAreaView, type Edge } from "react-native-safe-area-context";
import { ui } from "../../../constants/theme/styles";

type ScreenProps = {
  children: React.ReactNode;
  bg?: string;
  scrollable?: boolean;
  edges?: Edge[];
};

const Screen = ({
  children,
  bg,
  scrollable = true,
  edges = ["top", "bottom"],
}: ScreenProps) => {
  return (
    <SafeAreaView
      className={`flex-1 ${bg ?? "bg-background"}`}
      edges={edges}
    >
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        {scrollable ? (
          <ScrollView
            contentContainerClassName={ui.common.screen}
            keyboardShouldPersistTaps="handled"
          >
            {children}
          </ScrollView>
        ) : (
          <View className="flex-1">{children}</View>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default Screen;
