import Screen from "../../src/components/shared/Screen";
import { Diary } from "../../src/components/diaryFood/Diary";

const DiaryScreen = () => {
  return (
    <Screen scrollable={false} edges={["top"]}>
      <Diary />
    </Screen>
  );
};

export default DiaryScreen;
