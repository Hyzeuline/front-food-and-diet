import { ReactNode } from "react";
import { PanResponder, ScrollView, View } from "react-native";
import { ui } from "../../../constants/theme/styles";

interface SwipeableCardListProps {
  panHandlers: ReturnType<typeof PanResponder.create>["panHandlers"];
  children: ReactNode;
}

const SwipeableCardList = ({
  panHandlers,
  children,
}: SwipeableCardListProps) => {
  return (
    <View className="flex-1" {...panHandlers}>
      <ScrollView
        className={ui.common.listScroll}
        contentContainerClassName={ui.common.listScrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View className={ui.common.listGroup}>{children}</View>
      </ScrollView>
    </View>
  );
};

export default SwipeableCardList;
