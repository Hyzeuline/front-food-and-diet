import { PanResponder, ScrollView, View } from "react-native";
import { useTranslation } from "react-i18next";
import { type DayResponse, type MealSlotResponse } from "../../types/menu";
import { getLocalTitle, getLocalTitleIfExists } from "../../utils/getLocalTitle";
import { CardMenu } from "./CardMenu";

interface ListMenuProps {
  selectedDay: DayResponse | undefined;
  panHandlers: ReturnType<typeof PanResponder.create>["panHandlers"];
}

export const ListMenu = ({ selectedDay, panHandlers }: ListMenuProps) => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;

  const getDishList = (meal: MealSlotResponse) =>
    [
      getLocalTitleIfExists(meal.starter, lang),
      getLocalTitle(meal.maindish, lang),
      getLocalTitleIfExists(meal.garniture, lang),
      getLocalTitleIfExists(meal.dessert, lang),
    ].filter(Boolean) as string[];

  return (
    <View className="flex-1" {...panHandlers}>
      <ScrollView
        className="flex-1 bg-white"
        contentContainerClassName="gap-4"
        showsVerticalScrollIndicator={false}
      >
        {selectedDay && (
          <View className="gap-2 bg-white">
            <CardMenu
              type="breakfast"
              title={t("menus.breakfast")}
              dishes={[
                getLocalTitle(selectedDay.breakfast.meal, lang),
                getLocalTitle(selectedDay.breakfast.fruit, lang),
              ]}
              imageUrl={selectedDay.breakfast.meal.imageUrl}
              onAddToJournal={() => {}}
            />
            <CardMenu
              type="lunch"
              title={t("menus.lunch")}
              dishes={getDishList(selectedDay.lunch)}
              imageUrl={selectedDay.lunch.maindish.imageUrl}
              onAddToJournal={() => {}}
            />
            <CardMenu
              type="dinner"
              title={t("menus.dinner")}
              dishes={getDishList(selectedDay.dinner)}
              imageUrl={selectedDay.dinner.maindish.imageUrl}
              onAddToJournal={() => {}}
            />
          </View>
        )}
      </ScrollView>
    </View>
  );
};
