import { PanResponder } from "react-native";
import { useTranslation } from "react-i18next";
import { type DayResponse } from "../../types/menu";
import { getMealDishes } from "../../utils/getMealDishes";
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

  return (
    <SwipeableCardList panHandlers={panHandlers}>
      {selectedDay && (
        <>
          <CardMenu
            type="breakfast"
            dishes={getMealDishes(selectedDay.breakfast, lang)}
            imageUrl={selectedDay.breakfast.meal.imageUrl}
            onAddToDiary={() => onAddToDiary("breakfast")}
          />
          <CardMenu
            type="lunch"
            dishes={getMealDishes(selectedDay.lunch, lang)}
            imageUrl={selectedDay.lunch.maindish.imageUrl}
            onAddToDiary={() => onAddToDiary("lunch")}
          />
          <CardMenu
            type="dinner"
            dishes={getMealDishes(selectedDay.dinner, lang)}
            imageUrl={selectedDay.dinner.maindish.imageUrl}
            onAddToDiary={() => onAddToDiary("dinner")}
          />
        </>
      )}
    </SwipeableCardList>
  );
};
