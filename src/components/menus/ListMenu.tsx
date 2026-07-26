import { PanResponder } from "react-native";
import { useTranslation } from "react-i18next";
import { type DayResponse, type MealSlotResponse } from "../../types/menu";
import { getLocalTitle, getLocalTitleIfExists } from "../../utils/getLocalTitle";
import SwipeableCardList from "../shared/SwipeableCardList";
import { CardMenu } from "./CardMenu";

interface ListMenuProps {
  selectedDay: DayResponse | undefined;
  panHandlers: ReturnType<typeof PanResponder.create>["panHandlers"];
  onAddToDiary: (mealType: string) => void;
}

export const ListMenu = ({ selectedDay, panHandlers, onAddToDiary }: ListMenuProps) => {
  const { i18n } = useTranslation();
  const lang = i18n.language;

  const getDishList = (meal: MealSlotResponse) =>
    [
      getLocalTitleIfExists(meal.starter, lang),
      getLocalTitle(meal.maindish, lang),
      getLocalTitleIfExists(meal.garniture, lang),
      getLocalTitleIfExists(meal.dessert, lang),
    ].filter(Boolean) as string[];

  return (
    <SwipeableCardList panHandlers={panHandlers}>
      {selectedDay && (
        <>
          <CardMenu
            type="breakfast"
            dishes={[
              getLocalTitle(selectedDay.breakfast.meal, lang),
              getLocalTitle(selectedDay.breakfast.fruit, lang),
            ]}
            imageUrl={selectedDay.breakfast.meal.imageUrl}
            onAddToDiary={() => onAddToDiary("breakfast")}
          />
          <CardMenu
            type="lunch"
            dishes={getDishList(selectedDay.lunch)}
            imageUrl={selectedDay.lunch.maindish.imageUrl}
            onAddToDiary={() => onAddToDiary("lunch")}
          />
          <CardMenu
            type="dinner"
            dishes={getDishList(selectedDay.dinner)}
            imageUrl={selectedDay.dinner.maindish.imageUrl}
            onAddToDiary={() => onAddToDiary("dinner")}
          />
        </>
      )}
    </SwipeableCardList>
  );
};
