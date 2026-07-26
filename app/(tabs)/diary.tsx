import Screen from "../../src/components/shared/Screen";
import { Diary } from "../../src/components/diaryFood/Diary";

const DiaryScreen = () => {
  return (
    <Screen bg="bg-white" scrollable={false}>
      <Diary />
    </Screen>
  );
};

export default DiaryScreen;
