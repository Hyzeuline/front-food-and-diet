import { PanResponder, View } from "react-native";
import { type DiaryEntry } from "../../types/diary";
import { ui } from "../../../constants/theme/styles";
import SwipeableCardList from "../shared/SwipeableCardList";
import { CardDiary } from "./CardDiary";
import { EmptyStateDiary } from "./EmptyStateDiary";

type ListDiaryProps = {
  entries: DiaryEntry[] | undefined;
  panHandlers: ReturnType<typeof PanResponder.create>["panHandlers"];
  onAddMeal: () => void;
  onEdit: (entry: DiaryEntry) => void;
  onDelete: (entry: DiaryEntry) => void;
};

export const ListDiary = ({
  entries,
  panHandlers,
  onAddMeal,
  onEdit,
  onDelete,
}: ListDiaryProps) => {
  if (!entries || entries.length === 0)
    return (
      <View className={ui.diary.emptyStateContainer} {...panHandlers}>
        <EmptyStateDiary onAddMeal={onAddMeal} />
      </View>
    );

  return (
    <SwipeableCardList panHandlers={panHandlers}>
      {entries.map((entry) => (
        <CardDiary
          key={entry.id}
          entry={entry}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </SwipeableCardList>
  );
};
