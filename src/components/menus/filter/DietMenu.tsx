import { useTranslation } from "react-i18next";
import { useContext } from "react";
import { DropdownMenu } from "../../shared/DropdownMenu";
import { DietAllergiesContext, Diet } from "../../../contexts/DietAllergiesContext";

export const DietMenu = () => {
  const { t } = useTranslation();
  const { diet, setDiet } = useContext(DietAllergiesContext);

  const DIETS = [
    { label: t("menus.vegetarian"), value: "vegetarian" },
    { label: t("menus.omnivore"), value: "omnivore" },
  ];

  return (
    <DropdownMenu
      label={t("menus.dietLabel")}
      items={DIETS}
      value={diet}
      onChange={(value) => setDiet(value as Diet)}
    />
  );
};
